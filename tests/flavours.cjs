const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.argv[2] || "http://127.0.0.1:5180";

async function checkFlavours(page) {
  const { products } = await (await page.request.get(base + "/api/catalog")).json();
  const seen = new Map();
  let checked = 0;
  for (const p of products.filter(p => !p.custom)) {
    await page.goto(base + "/#/p/" + p.id);
    await page.locator(".pp h1").filter({ hasText: p.n }).waitFor();
    for (const flavour of p.fl || [""]) {
      if (flavour) await page.locator('.pill[data-opt="' + flavour + '"]').click();
      const state = await page.evaluate(async () => {
        const active = document.querySelector(".pfx img.on");
        await active?.decode();
        const pill = document.querySelector('.pill[aria-checked="true"]');
        const style = getComputedStyle(document.documentElement);
        const values = prefix => ["r", "g", "b"].map(k => +style.getPropertyValue("--" + prefix + k));
        const luminance = colour => colour.map(n => n / 255)
          .map(n => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
          .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
        const [a, b] = [luminance(values("p")), luminance(values("t"))].sort((a, b) => b - a);
        return {
          texture: active?.dataset.texture, selected: pill?.dataset.opt || "",
          contrast: (a + 0.05) / (b + 0.05), overflow: document.documentElement.scrollWidth > innerWidth,
          rgb: values("p").join(","), swatch: pill?.style.getPropertyValue("--a"),
        };
      });
      assert.equal(state.selected, flavour);
      assert.ok(state.texture, p.id + " " + flavour);
      assert.ok(state.contrast >= 4.5, JSON.stringify(state));
      assert.equal(state.overflow, false);
      if (flavour) {
        assert.equal(state.swatch, state.rgb);
        const key = flavour.replace("&", "and");
        if (seen.has(key)) assert.equal(seen.get(key), state.texture);
        seen.set(key, state.texture);
      }
      checked++;
    }
  }
  assert.equal(new Set(seen.values()).size, seen.size);
  console.log(checked, "product selections checked across", seen.size, "flavours");
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.setDefaultTimeout(6000);
    await checkFlavours(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(base + "/");
    await page.reload();
    await page.click("#searchOpen");
    await page.fill("#srchQ", "premium gold");
    await page.click('#srchRes a[href="#/p/premium-gold-whey"]');
    await page.locator('.pfx img.on[data-texture="belgian"]').waitFor();
    await page.waitForTimeout(900);
    await page.click('.pill[data-opt="Double Rich Chocolate"]');
    await page.waitForSelector("html.vt-wipe", { state: "attached" });
    for (const f of ["Vanilla Creme", "Cookie & Cream", "Cafe Latte"])
      await page.locator('.pill[data-opt="' + f + '"]').evaluate(el => el.click());
    await page.waitForSelector('.pfx img.on[data-texture="latte"]');
    await page.waitForSelector("html.vt-wipe", { state: "detached" });
    await page.click("#buyrow [data-padd]");
    await page.getByText(/Cafe Latte/).and(page.locator("#bagItems .s")).first().waitFor();
    assert.deepEqual(errors, []);
    console.log("Animated switching, search and bag passed");
  } finally {
    await browser.close();
  }
})();
