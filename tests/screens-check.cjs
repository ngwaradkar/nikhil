// Browser check for the project screenshot galleries.
// Usage: node tests/screens-check.cjs   (serves the repo root on :4180, drives Chromium)
const { spawn } = require("child_process");
const path = require("path");
const { chromium } = require("playwright");

const root = path.join(__dirname, "..");
const PORT = 4180;
const URL = `http://localhost:${PORT}/index.html`;
const LB = "[data-nw-lightbox]";
const expected = { planning: 1, shift: 1, tml: 5, vinplan: 1, aging: 1 };

const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push(true);
    console.log(`PASS  ${name}`);
  } catch (e) {
    results.push(false);
    console.log(`FAIL  ${name}\n      ${String(e.message || e).split("\n")[0]}`);
  }
}
const assert = (c, m) => {
  if (!c) throw new Error(m);
};

async function open(browser, viewport) {
  const page = await browser.newPage({ viewport });
  page.errors = [];
  page.on("console", (m) => m.type() === "error" && page.errors.push(m.text()));
  page.on("pageerror", (e) => page.errors.push(String(e)));
  page.on("response", (r) => r.status() >= 400 && page.errors.push(`${r.status()} ${r.url()}`));
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000); // template preloader
  return page;
}

// Scroll the way a visitor does (mouse wheel), until the target sits still in view.
// Programmatic scrollIntoView scrolls the template's hidden smooth-scroll wrapper,
// a state no visitor can reach, so it is not used here.
async function settle(page, loc) {
  const vh = page.viewportSize().height;
  for (let i = 0; i < 80; i++) {
    const b = await loc.boundingBox();
    if (b && b.y > 60 && b.y + Math.min(b.height, 120) < vh) {
      await page.waitForTimeout(400);
      const b2 = await loc.boundingBox();
      if (b2 && Math.abs(b2.y - b.y) < 1) return;
      continue;
    }
    await page.mouse.move(page.viewportSize().width / 2, vh / 2);
    await page.mouse.wheel(0, b ? Math.max(-1500, Math.min(1500, b.y - vh / 3)) : 800);
    await page.waitForTimeout(500);
  }
  throw new Error("could not scroll the target into view");
}
// Click where the target is drawn, like a mouse. (locator.click() may re-scroll the
// template's hidden wrapper first, which moves the page under the cursor.)
async function clickSettled(page, loc) {
  await settle(page, loc);
  const b = await loc.boundingBox();
  const vw = page.viewportSize().width;
  const x = Math.min(Math.max(b.x + b.width / 2, 5), vw - 5);
  const y = b.y + Math.min(b.height / 2, 80);
  await page.mouse.click(x, y);
}

const imgReady = (page, sel) =>
  page.waitForFunction((s) => {
    const i = document.querySelector(s);
    return i && i.complete && i.naturalWidth > 0;
  }, sel, { timeout: 10000 });

(async () => {
  const server = spawn("python3", ["-m", "http.server", String(PORT), "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
  await new Promise((r) => setTimeout(r, 800));
  const browser = await chromium.launch();
  try {
    const p = await open(browser, { width: 1440, height: 900 });

    await check("page loads nikhil.js and nikhil.css by a version that matches their content", async () => {
      // A browser keeps site files for up to 10 minutes. Without a version that changes with
      // the file, a reload can pair the new page with the old script (Projects button dead).
      const html = require("fs").readFileSync(path.join(root, "index.html"), "utf8");
      for (const f of ["assets/js/nikhil.js", "assets/css/nikhil.css"]) {
        const want = require("crypto").createHash("sha1").update(require("fs").readFileSync(path.join(root, f))).digest("hex").slice(0, 8);
        assert(html.includes(`${f}?v=${want}"`), `${f} is not loaded as ?v=${want} (run tests/stamp-assets.py)`);
      }
    });

    await check("no project image is labelled illustrative", async () => {
      const alts = await p.$$eval(".portfolio-three-thumb img", (els) => els.map((e) => e.alt + " " + e.src));
      assert(alts.length === 5, `found ${alts.length} project images`);
      for (const a of alts) assert(!/illustrative|proj-\d/i.test(a), a);
    });

    await check("every project cover image loads (lazy, so scroll to each)", async () => {
      const imgs = p.locator(".portfolio-three-thumb img");
      for (let i = 0; i < 5; i++) {
        await settle(p, imgs.nth(i));
        await p.waitForFunction((e) => e.complete && e.naturalWidth > 0, await imgs.nth(i).elementHandle(), { timeout: 10000 });
      }
    });

    for (const [id, count] of Object.entries(expected)) {
      await check(`${id}: clicking the image opens its gallery with ${count} screen(s)`, async () => {
        const thumb = p.locator(`.portfolio-three-thumb a[data-nw-gallery="${id}"]`);
        await clickSettled(p, thumb);
        await p.waitForSelector(LB, { timeout: 3000 });
        const label = await p.locator(`${LB} [data-nw-count]`).innerText();
        assert(label.includes(`/ ${count}`), `counter "${label}"`);
        await imgReady(p, `${LB} img[data-nw-main]`);
        const w = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().width);
        assert(w >= 1000, `screenshot shown ${Math.round(w)}px wide`);
        await p.keyboard.press("Escape");
        await p.waitForSelector(LB, { state: "detached", timeout: 2000 });
      });
    }

    // Facts each project's details must state, word for word from the CV.
    const cvFacts = {
      planning: ["393+ part numbers", "13 production lines", "27 working days", "PRH.F.46.00", "80+ part numbers",
        "6–8 hrs", "60–90 min", "~85%", "3–4 hrs", "45–60 min", "~73%"],
      shift: ["dynamic targets", "run-rate projection", "carry-forward", "8–16 hrs", "4–8 hrs", "~50%"],
      tml: ["VIN clearance, FIFO allocation", "quality-hold handling", "Excellence in Digital Transformation Using AI"],
      vinplan: ["3-day rolling", "vehicle float, WIP and variant constraints", "TCF-1 and TCF-2"],
      aging: ["BIW→Paint and Paint→PBS", "holiday-aware", "downloadable management reports"],
    };
    for (const [id, facts] of Object.entries(cvFacts)) {
      await check(`${id}: project details state the CV facts and sit above a visible screenshot`, async () => {
        await clickSettled(p, p.locator(`.portfolio-three-thumb a[data-nw-gallery="${id}"]`));
        await p.waitForSelector(LB);
        const box = p.locator(`${LB} [data-nw-details]`);
        assert(await box.isVisible(), "no visible project details");
        const text = (await box.innerText()).replace(/\s+/g, " ");
        for (const f of facts) assert(text.includes(f), `details missing "${f}"`);
        const fs = await box.locator("p").first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
        assert(fs >= 15, `details text only ${fs}px`);
        await imgReady(p, `${LB} img[data-nw-main]`);
        const top = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().top);
        assert(top < 900 - 150, `screenshot starts at ${Math.round(top)}px, below the first screen`);
        await p.keyboard.press("Escape");
        await p.waitForSelector(LB, { state: "detached" });
      });
    }

    await check("every screenshot's declared size matches the image file", async () => {
      for (const id of Object.keys(expected)) {
        await clickSettled(p, p.locator(`.portfolio-three-thumb a[data-nw-gallery="${id}"]`));
        await p.waitForSelector(LB);
        for (let i = 0; i < expected[id]; i++) {
          await imgReady(p, `${LB} img[data-nw-main]`);
          const d = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) =>
            [e.naturalWidth, e.naturalHeight, +e.getAttribute("width"), +e.getAttribute("height"), e.src]);
          assert(d[0] === d[2] && d[1] === d[3], `${d[4]}: file ${d[0]}x${d[1]}, declared ${d[2]}x${d[3]}`);
          if (i < expected[id] - 1) await p.keyboard.press("ArrowRight");
        }
        await p.keyboard.press("Escape");
        await p.waitForSelector(LB, { state: "detached" });
      }
    });

    await check("tml: screen titles and captions match what the screenshots show", async () => {
      await clickSettled(p, p.locator('.portfolio-three-thumb a[data-nw-gallery="tml"]'));
      await p.waitForSelector(LB);
      const seen = [];
      for (let i = 0; i < 5; i++) {
        seen.push(await p.locator(`${LB} .nw-lb-bar`).innerText());
        await p.keyboard.press("ArrowRight");
      }
      const all = seen.join("\n");
      assert(all.includes("TCF Final Vehicle Summary Report"), "summary report title is not the app's own title");
      assert(!/last 3 days/i.test(all), "caption says last 3 days; the app asks for the last 2 days");
      assert(/BIW number/i.test(seen[2]), "float search caption should say it searches by BIW number");
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("tml: each app in the details jumps to its screens, and Project details returns", async () => {
      await clickSettled(p, p.locator('.portfolio-three-thumb a[data-nw-gallery="tml"]'));
      await p.waitForSelector(LB);
      await p.locator(`${LB} [data-nw-details] button`, { hasText: "Final Vehicle Summary" }).click();
      const label = await p.locator(`${LB} [data-nw-count]`).innerText();
      assert(label.startsWith("5 /"), `Final Vehicle Summary opened screen "${label}"`);
      await imgReady(p, `${LB} img[data-nw-main]`);
      await p.waitForTimeout(100);
      const imgTop = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().top);
      const stageTop = await p.locator(`${LB} [data-nw-stage]`).evaluate((e) => e.getBoundingClientRect().top);
      assert(imgTop - stageTop < 40, `screen 5 starts ${Math.round(imgTop - stageTop)}px down the viewer`);
      await p.locator(`${LB} [data-nw-about]`).click();
      await p.waitForTimeout(100);
      const st = await p.locator(`${LB} [data-nw-stage]`).evaluate((e) => e.scrollTop);
      assert(st === 0, `Project details left the viewer at scrollTop ${st}`);
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("tml: arrows step through all 5 screens and every one loads", async () => {
      const before = await p.evaluate(() => window.scrollY);
      await clickSettled(p, p.locator('.portfolio-three-thumb a[data-nw-gallery="tml"]'));
      await p.waitForSelector(LB);
      for (let i = 1; i <= 5; i++) {
        const label = await p.locator(`${LB} [data-nw-count]`).innerText();
        assert(label.startsWith(`${i} /`), `expected screen ${i}, counter "${label}"`);
        await imgReady(p, `${LB} img[data-nw-main]`);
        if (i < 5) await p.keyboard.press("ArrowRight");
      }
      await p.keyboard.press("ArrowRight"); // wraps to 1
      assert((await p.locator(`${LB} [data-nw-count]`).innerText()).startsWith("1 /"), "did not wrap to 1");
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
      const after = await p.evaluate(() => window.scrollY);
      assert(Math.abs(after - before) < 5, `page scroll moved ${before} -> ${after}`);
    });

    await check("tml: tall screenshot keeps full height and the gallery scrolls to its bottom", async () => {
      await clickSettled(p, p.locator('.portfolio-three-thumb a[data-nw-gallery="tml"]'));
      await p.waitForSelector(LB);
      await imgReady(p, `${LB} img[data-nw-main]`);
      const h = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().height);
      assert(h > 3500, `rendered height ${Math.round(h)}`);
      const stage = p.locator(`${LB} [data-nw-stage]`);
      await stage.hover();
      for (let i = 0; i < 12; i++) await p.mouse.wheel(0, 800);
      await p.waitForTimeout(400);
      const top = await stage.evaluate((e) => e.scrollTop);
      assert(top > 3000, `wheel scrolled the gallery only to ${top}`);
    });

    await check("tml: Actual size shows the screenshot at its full 1920px width", async () => {
      await p.locator(`${LB} [data-nw-zoom]`).click();
      await p.waitForTimeout(150);
      const w = await p.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().width);
      assert(Math.abs(w - 1920) < 2, `width ${w}`);
      await p.locator(`${LB} [data-nw-close]`).click();
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("title and arrow button also open the gallery", async () => {
      await clickSettled(p, p.locator('h2 a[data-nw-gallery="shift"]'));
      await p.waitForSelector(LB);
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
      await clickSettled(p, p.locator('.portfolio-three-btn[data-nw-gallery="vinplan"]'));
      await p.waitForSelector(LB);
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("clicking a card's description text also opens its gallery", async () => {
      await clickSettled(p, p.locator('.portfolio-three-item:has(a[data-nw-gallery="tml"]) .nw-desc'));
      await p.waitForSelector(LB, { timeout: 3000 });
      const label = await p.locator(`${LB} [data-nw-count]`).innerText();
      assert(label.includes("/ 5"), `opened "${label}"`);
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("closing a gallery leaves the page where it was", async () => {
      const thumb = p.locator('.portfolio-three-thumb a[data-nw-gallery="planning"]');
      await settle(p, thumb);
      // read the position right before the click, with no scrolling in between
      const y0 = await p.evaluate(() => window.scrollY);
      const tb = await thumb.boundingBox();
      await p.mouse.click(tb.x + tb.width / 2, tb.y + Math.min(tb.height / 2, 80));
      await p.waitForSelector(LB);
      await p.locator(`${LB} [data-nw-close]`).click();
      await p.waitForSelector(LB, { state: "detached" });
      await p.waitForTimeout(2000); // let smooth scrolling come to rest
      const y1 = await p.evaluate(() => window.scrollY);
      assert(Math.abs(y1 - y0) < 5, `page jumped ${y0} -> ${y1}`);
      await clickSettled(p, p.locator('.portfolio-three-thumb a[data-nw-gallery="aging"]'));
      await p.waitForSelector(LB, { timeout: 3000 });
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("page still scrolls after closing the gallery", async () => {
      const y0 = await p.evaluate(() => window.scrollY);
      await p.mouse.wheel(0, 1200);
      await p.waitForTimeout(1200);
      const y1 = await p.evaluate(() => window.scrollY);
      assert(y1 > y0 + 300, `scrollY ${y0} -> ${y1}`);
    });

    const clickBox = async (page, loc) => {
      const b = await loc.boundingBox();
      assert(b, "not on screen");
      await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    };
    const projectsBtn = (page) => page.locator("header [data-nw-projects]");

    await check("header Projects button stays on screen after scrolling and opens all 5 projects", async () => {
      const btn = projectsBtn(p);
      assert(await btn.isVisible(), "no visible Projects button in the header");
      const b = await btn.boundingBox();
      assert(b.y >= 0 && b.y + b.height <= 900, `button at y=${Math.round(b.y)}`);
      await clickBox(p, btn);
      await p.waitForSelector(LB);
      const tiles = p.locator(`${LB} [data-nw-open]`);
      assert((await tiles.count()) === 5, `overview shows ${await tiles.count()} projects`);
      assert(await tiles.first().isVisible(), "overview not visible");
      assert((await p.locator(`${LB} [data-nw-tab]`).count()) === 5, "expected 5 project tabs");
      assert(!(await p.locator(`${LB} img[data-nw-main]`).isVisible()), "a screenshot shows on the overview");
      const names = (await p.locator(`${LB} [data-nw-tabs]`).innerText()).replace(/\s+/g, " ");
      for (const n of ["Monthly & Weekly Planning", "Shift-wise Planner", "TML Planner Dashboard", "TML VIN Generation Plan", "TML Paint Aging Report"])
        assert(names.includes(n), `tabs missing "${n}"`);
    });

    await check("overview: clicking a project opens its details and screenshot", async () => {
      await p.locator(`${LB} [data-nw-open="vinplan"]`).click();
      assert((await p.locator(`${LB} [data-nw-count]`).innerText()).includes("1 / 1"), "VIN plan should have 1 screen");
      const t = await p.locator(`${LB} [data-nw-details]`).innerText();
      assert(t.includes("3-day rolling"), "VIN plan details missing");
      assert(await p.locator(`${LB} [data-nw-tab="vinplan"][aria-selected="true"]`).count() === 1, "tab not selected");
      await imgReady(p, `${LB} img[data-nw-main]`);
      assert(await p.locator(`${LB} img[data-nw-main]`).isVisible(), "screenshot not shown");
    });

    await check("tabs switch projects one by one, and All projects returns to the overview", async () => {
      const want = { planning: "1 / 1", shift: "1 / 1", tml: "1 / 5", vinplan: "1 / 1", aging: "1 / 1" };
      for (const [id, count] of Object.entries(want)) {
        await p.locator(`${LB} [data-nw-tab="${id}"]`).click();
        const c = await p.locator(`${LB} [data-nw-count]`).innerText();
        assert(c.includes(count), `${id}: counter "${c}"`);
        await imgReady(p, `${LB} img[data-nw-main]`);
        const st = await p.locator(`${LB} [data-nw-stage]`).evaluate((e) => e.scrollTop);
        assert(st === 0, `${id}: opened scrolled to ${st}, details hidden`);
      }
      await p.locator(`${LB} [data-nw-home]`).click();
      assert(await p.locator(`${LB} [data-nw-open]`).first().isVisible(), "overview did not come back");
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("Projects button still works after scrolling down the page", async () => {
      await p.mouse.move(720, 450);
      for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, 900); await p.waitForTimeout(300); }
      await p.waitForTimeout(1500);
      await clickBox(p, projectsBtn(p));
      await p.waitForSelector(LB, { timeout: 3000 });
      await p.keyboard.press("Escape");
      await p.waitForSelector(LB, { state: "detached" });
    });

    await check("no console errors or failed requests (desktop)", async () => {
      assert(p.errors.length === 0, p.errors.join(" | "));
    });
    await p.close();

    const m = await open(browser, { width: 390, height: 844 });
    await check("phone: gallery fits the screen width with no sideways page scroll", async () => {
      const thumb = m.locator('.portfolio-three-thumb a[data-nw-gallery="tml"]');
      await clickSettled(m, thumb);
      await m.waitForSelector(LB);
      await imgReady(m, `${LB} img[data-nw-main]`);
      const w = await m.locator(`${LB} img[data-nw-main]`).evaluate((e) => e.getBoundingClientRect().width);
      assert(w >= 340 && w <= 390, `image ${Math.round(w)}px on a 390px screen`);
      const sw = await m.evaluate(() => document.documentElement.scrollWidth);
      assert(sw <= 390, `page scrollWidth ${sw}`);
      const dw = await m.locator(`${LB} [data-nw-details]`).evaluate((e) => [e.scrollWidth, e.clientWidth]);
      assert(dw[0] <= dw[1] + 1, `details overflow sideways ${dw[0]} > ${dw[1]}`);
      await m.keyboard.press("Escape");
    });
    await check("phone: Projects button is in the header and the overview fits the screen", async () => {
      const btn = m.locator("header [data-nw-projects]");
      assert(await btn.isVisible(), "no Projects button on phone");
      const b = await btn.boundingBox();
      assert(b.x >= 0 && b.x + b.width <= 390, `button outside screen x=${b.x}`);
      await m.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      await m.waitForSelector(LB);
      const tile = await m.locator(`${LB} [data-nw-open]`).first().boundingBox();
      assert(tile.width <= 390 && tile.x >= 0, `tile ${Math.round(tile.x)}+${Math.round(tile.width)}`);
      const sw = await m.evaluate(() => document.documentElement.scrollWidth);
      assert(sw <= 390, `page scrollWidth ${sw}`);
      const close = await m.locator(`${LB} [data-nw-close]`).boundingBox();
      assert(close.x + close.width <= 390, "Close is off screen");
      await m.locator(`${LB} [data-nw-tab="aging"]`).click();
      assert((await m.locator(`${LB} [data-nw-details]`).innerText()).includes("holiday-aware"), "aging details missing");
      await m.keyboard.press("Escape");
    });
    await check("no console errors or failed requests (phone)", async () => {
      assert(m.errors.length === 0, m.errors.join(" | "));
    });
    await m.close();
  } finally {
    await browser.close();
    server.kill();
  }
  const failed = results.filter((r) => !r).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})();
