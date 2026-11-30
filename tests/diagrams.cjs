const { chromium } = require(process.env.PLAYWRIGHT_PATH || "playwright");
const { createServer } = require("../scripts/serve.cjs");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

(async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
    const page = await browser.newPage();
    // Exercise the retained textbook-image path separately from curated native packs.
    await page.route("**/content-bootstrap.js", route => route.fulfill({ contentType: "text/javascript", body: "" }));
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const out = path.join(__dirname, "../test-output/diagrams");
    fs.mkdirSync(out, { recursive: true });
    const url = `http://127.0.0.1:${server.address().port}/`;
    for (const theme of ["light", "dark"]) {
      for (const [width, height] of [[360, 740], [390, 844], [650, 900], [651, 900], [768, 900], [900, 900], [901, 900], [1024, 768], [1199, 900], [1200, 900], [1440, 900]]) {
        await page.setViewportSize({ width, height });
        await page.goto(url);
        if (await page.locator("html").getAttribute("data-theme") !== theme) {
          if (await page.locator(".theme-toggle").isVisible()) await page.locator(".theme-toggle").click();
          else { await page.getByRole("button", { name: "Card actions", exact: true }).click();
          await page.getByRole("menuitemcheckbox", { name: "Dark mode", exact: true }).click(); }
        }
        for (const id of ["demand", "price-elasticity"]) {
          const image = page.locator(`img[data-diagram="${id}"]`);
          await image.waitFor({ state: "visible" });
          const values = await image.evaluate(img => ({ loaded: img.complete && img.naturalWidth > 0, width: img.naturalWidth, height: img.naturalHeight, fit: getComputedStyle(img).objectFit, background: getComputedStyle(img).backgroundColor, box: img.getBoundingClientRect().toJSON(), alt: img.alt }));
          assert.ok(values.loaded);
          assert.equal(values.fit, "contain");
          assert.equal(values.background, "rgb(255, 255, 255)");
          assert.match(values.alt, /P1 to P2.*Q1 to Q2/);
          assert.ok(values.box.width <= width);
          const canvasHeight = await page.locator(`canvas[data-concept="${id}"]`).evaluate(canvas => parseFloat(getComputedStyle(canvas).height));
          assert.ok(Math.abs(values.box.height - canvasHeight) < 0.1, `${id}: image must follow responsive canvas height`);
          assert.equal(await page.locator(`canvas[data-concept="${id}"]`).isVisible(), false);
          await image.scrollIntoViewIfNeeded();
          const overflow = await page.locator(`[data-point="${id}"] .refresh-body`).evaluate(body => body.scrollHeight - body.clientHeight);
          assert.ok(overflow <= 1, `${id}: inner scroll at ${width}x${height}: ${overflow}`);
          const actionsBottom = await page.evaluate(id => (document.documentElement.dataset.layout === 'swipe' ? document.querySelector('.feed-rail') : document.querySelector(`[data-point="${id}"] footer`)).getBoundingClientRect().bottom, id);
          assert.ok(actionsBottom <= height, `${id}: actions covered at ${width}x${height}`);
          await image.screenshot({ path: path.join(out, `${id}-${theme}-${width}.png`) });
          await page.locator(`[data-point="${id}"] button[title="Enlarge diagram"]`).click();
          const enlarged = page.locator("#modal img");
          assert.ok(await enlarged.evaluate(img => img.getBoundingClientRect().width <= img.parentElement.clientWidth));
          await page.getByRole("button", { name: "Show original size" }).click();
          assert.equal(await enlarged.evaluate(img => img.getBoundingClientRect().width), values.width);
          assert.equal(await enlarged.evaluate(img => img.getBoundingClientRect().height), values.height);
          await page.getByRole("button", { name: "Fit diagram to width" }).click();
          assert.ok(await enlarged.evaluate(img => img.getBoundingClientRect().width <= img.parentElement.clientWidth));
          await page.getByRole("button", { name: "Close dialog" }).click();
        }
      }
    }
    await page.route("**/assets/diagrams/*.png", route => route.abort());
    await page.goto(url);
    for (const id of ["demand", "price-elasticity"]) {
      const canvas = page.locator(`canvas[data-concept="${id}"]`);
      await canvas.waitFor({ state: "visible" });
      assert.ok(await canvas.evaluate(c => c.getContext("2d").getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 0)));
      assert.match(await canvas.getAttribute("aria-label"), /P1 to P2/);
    }
    assert.deepEqual(errors, []);
    console.log("Textbook diagrams: load, contain fit, alt text, original-size zoom and canvas fallback; both themes at eleven viewport sizes, including feed breakpoint boundaries.");
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
