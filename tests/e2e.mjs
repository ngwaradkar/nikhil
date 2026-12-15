// End-to-end checks against the production build (run `npm run build` first).
// Starts `vite preview`, drives Chromium with Playwright, prints PASS/FAIL per check.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 4174;
const BASE = `http://localhost:${PORT}/nikhil/`;

const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push([name, true]);
    console.log(`PASS  ${name}`);
  } catch (err) {
    results.push([name, false]);
    console.log(`FAIL  ${name}\n      ${String(err.message || err).split("\n")[0]}`);
  }
}
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("preview server did not start");
}

// Opens a page and records console errors on it.
async function open(browser, url, viewport = { width: 1440, height: 900 }) {
  const page = await browser.newPage({ viewport });
  page.errors = [];
  page.on("console", (m) => m.type() === "error" && page.errors.push(m.text()));
  page.on("pageerror", (e) => page.errors.push(String(e)));
  await page.goto(url, { waitUntil: "networkidle" });
  return page;
}

const server = spawn("npx", ["vite", "preview", "--port", String(PORT), "--strictPort"], {
  cwd: root,
  stdio: "ignore",
});

let browser;
try {
  await waitForServer();
  browser = await chromium.launch();

  // ---------------- Home page ----------------
  const home = await open(browser, BASE);

  await check("home: title names Nikhil Waradkar", async () => {
    assert((await home.title()).includes("Nikhil Waradkar"), `title was "${await home.title()}"`);
  });

  await check("home: six project cards", async () => {
    const n = await home.locator("[data-testid=project-card]").count();
    assert(n === 6, `found ${n} cards`);
  });

  await check("home: projects, experience, skills, contact sections", async () => {
    for (const id of ["projects", "experience", "skills", "contact"]) {
      const text = (await home.locator(`#${id}`).innerText()).trim();
      assert(text.length > 40, `#${id} is empty`);
    }
  });

  await check("home: no freelance content", async () => {
    const body = await home.locator("body").innerText();
    for (const word of ["Pricing", "Testimonial", "WhatsApp"]) {
      assert(!body.includes(word), `page contains "${word}"`);
    }
  });

  await check("home: every card image loads", async () => {
    const imgs = home.locator("[data-testid=project-card] img");
    const n = await imgs.count();
    assert(n === 6, `found ${n} card images`);
    for (let i = 0; i < n; i++) {
      await imgs.nth(i).scrollIntoViewIfNeeded();
      await home.waitForFunction((el) => el.complete, await imgs.nth(i).elementHandle());
      const w = await imgs.nth(i).evaluate((el) => el.naturalWidth);
      assert(w > 0, `card image ${i} did not load`);
    }
  });

  await check("home: no console errors", async () => {
    assert(home.errors.length === 0, home.errors.join(" | "));
  });
} finally {
  await browser?.close();
  server.kill();
}

const failed = results.filter(([, ok]) => !ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
