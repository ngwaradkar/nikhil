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
  await home.close();

  // ---------------- Project view ----------------
  const ids = [
    "vin-generation-dashboard",
    "datewise-planning",
    "shortage-float-tracker",
    "vin-production-plan",
    "paint-aging-analytics",
    "shiftwise-planner",
  ];
  const view = "[data-testid=project-view]";
  const hashOf = (p) => p.evaluate(() => location.hash);

  const pv = await open(browser, BASE);

  await check("project: clicking the first card opens its view", async () => {
    await pv.locator("[data-testid=project-card]").first().click();
    await pv.waitForSelector(view, { timeout: 3000 });
    const h = await hashOf(pv);
    assert(h === "#/project/vin-generation-dashboard", `hash was ${h}`);
  });

  await check("project: first screenshot renders at least 1000px wide", async () => {
    const img = pv.locator(`${view} [data-testid=screenshot] img`).first();
    await img.waitFor();
    const w = await img.evaluate((el) => el.getBoundingClientRect().width);
    assert(w >= 1000, `rendered width ${w}`);
  });

  await check("project: ArrowRight / ArrowLeft move between projects", async () => {
    await pv.keyboard.press("ArrowRight");
    await pv.waitForFunction(() => location.hash === "#/project/datewise-planning", null, { timeout: 2000 });
    await pv.keyboard.press("ArrowLeft");
    await pv.waitForFunction(() => location.hash === "#/project/vin-generation-dashboard", null, { timeout: 2000 });
  });

  await check("project: Escape closes the view", async () => {
    await pv.keyboard.press("Escape");
    await pv.waitForSelector(view, { state: "detached", timeout: 2000 });
  });

  await check("project: browser Back closes the view and keeps scroll position", async () => {
    const card = pv.locator("[data-testid=project-card]").nth(2);
    await card.scrollIntoViewIfNeeded();
    const before = await pv.evaluate(() => window.scrollY);
    await card.click();
    await pv.waitForSelector(view);
    await pv.goBack();
    await pv.waitForSelector(view, { state: "detached", timeout: 2000 });
    await pv.waitForTimeout(150);
    const after = await pv.evaluate(() => window.scrollY);
    assert(Math.abs(after - before) < 5, `scrollY ${before} -> ${after}`);
  });

  await check("project: every screenshot in every project loads", async () => {
    for (const id of ids) {
      await pv.evaluate((h) => (location.hash = h), `#/project/${id}`);
      await pv.waitForSelector(view);
      const imgs = pv.locator(`${view} [data-testid=screenshot] img`);
      const n = await imgs.count();
      assert(n > 0, `${id}: no screenshots`);
      for (let i = 0; i < n; i++) {
        await imgs.nth(i).scrollIntoViewIfNeeded();
        await pv.waitForFunction((el) => el.complete, await imgs.nth(i).elementHandle(), { timeout: 10000 });
        const w = await imgs.nth(i).evaluate((el) => el.naturalWidth);
        assert(w > 0, `${id}: screenshot ${i} did not load`);
      }
    }
  });

  await check("project: tall screenshot is full height and the view scrolls", async () => {
    await pv.evaluate(() => (location.hash = "#/project/vin-production-plan"));
    await pv.waitForSelector(view);
    const img = pv.locator(`${view} [data-testid=screenshot] img`).first();
    const h = await img.evaluate((el) => el.getBoundingClientRect().height);
    assert(h > 3000, `rendered height ${h}`);
    const scrolls = await pv.locator(view).evaluate((el) => el.scrollHeight > el.clientHeight + 1000);
    assert(scrolls, "project view does not scroll");
  });

  await check("project: clicking a screenshot opens zoom at native size; Escape closes only zoom", async () => {
    await pv.evaluate(() => (location.hash = "#/project/paint-aging-analytics"));
    await pv.waitForSelector(view);
    await pv.locator(`${view} [data-testid=screenshot] img`).first().click();
    await pv.waitForSelector("[data-testid=zoom-viewer]", { timeout: 2000 });
    const zimg = pv.locator("[data-testid=zoom-viewer] img");
    await pv.waitForFunction((el) => el.complete, await zimg.elementHandle());
    const w = await zimg.evaluate((el) => el.getBoundingClientRect().width);
    assert(Math.abs(w - 1920) < 2, `zoom width ${w}`);
    await pv.keyboard.press("Escape");
    await pv.waitForSelector("[data-testid=zoom-viewer]", { state: "detached", timeout: 2000 });
    assert((await pv.locator(view).count()) === 1, "project view closed too");
  });

  await check("project: no console errors while browsing", async () => {
    assert(pv.errors.length === 0, pv.errors.join(" | "));
  });
  await pv.close();

  const deep = await open(browser, `${BASE}#/project/paint-aging-analytics`);
  await check("deep link: opens the project; Close returns to the home page", async () => {
    await deep.waitForSelector(view, { timeout: 3000 });
    await deep.locator("[data-testid=project-close]").click();
    await deep.waitForSelector(view, { state: "detached", timeout: 2000 });
    const n = await deep.locator("[data-testid=project-card]").count();
    assert(n === 6, `found ${n} cards after closing`);
  });
  await deep.close();

  const bad = await open(browser, `${BASE}#/project/nope`);
  await check("unknown project id: home page, no errors", async () => {
    assert((await bad.locator(view).count()) === 0, "a project view opened");
    const n = await bad.locator("[data-testid=project-card]").count();
    assert(n === 6, `found ${n} cards`);
    assert(bad.errors.length === 0, bad.errors.join(" | "));
  });
  await bad.close();
} finally {
  await browser?.close();
  server.kill();
}

const failed = results.filter(([, ok]) => !ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
