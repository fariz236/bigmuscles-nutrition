const { chromium } = require("playwright");
const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const base = "http://127.0.0.1:5173";
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const errors = [];
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
    page.setDefaultTimeout(8000);
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") console.log(m.text().slice(0,150)); });
    const click = s => page.locator(s).first().click();
    const text = () => page.locator("#coBody").innerText();
    const catalog = await (await page.request.get(base + "/api/catalog")).json();
    assert.equal(catalog.demo,true);
    assert.equal((await page.request.get(base + "/api/admin/orders")).status(),401);
    await page.goto(base + "/#/p/premium-gold-whey");
    await click('[data-opt="Cafe Latte"]');
    await click("#buyrow [data-pbuy]");
    await page.locator('[value="test"]').check();
    await click("#coBody [type=submit]");
    await click('[data-action="pay"]');
    await page.getByText(/test paid/).waitFor();
    console.log("Mobile payment",await text());
    const id = (await text()).match(/#([a-f0-9-]+)/)[1];
    await page.reload();
    await click(".fc [data-orders]");
    await click("[data-recent]");
    await page.getByText(/test paid/).waitFor();
    assert.ok((await text()).includes(id));
    await page.setViewportSize({width:667,height:375});
    await page.goto(base + "/admin");
    await page.locator("#key").fill(readFileSync(".dev.vars","utf8").match(/^ADMIN_TOKEN=(.+)$/m)[1].trim());
    await click("#login button");
    await page.locator('[data-id="' + id + '"]').waitFor();
    page.on("dialog", dlg => dlg.accept("Courier 001"));
    await click('[data-id="' + id + '"] [data-status="cancelled"]');
    await page.getByText(/cancelled · cancelled/).first().waitFor();
    console.log("Cancelled and restocked");
    await click("#products");
    await click('[data-edit="premium-gold-whey"]');
    assert.equal(await page.locator('[name="units"]').nth(2).inputValue(),"25");
    await click("#close");
    {
      await click("#add");
      const slug = "qa-" + Date.now();
      for (const [name,val] of Object.entries({n:"QA Whey", id:slug, d:"Test pack", lead:"Test description", p:"399", units:"5"}))
        await page.locator('[name="'+name+'"]').fill(val);
      await click("#edit .primary");
      await page.getByText(/Product saved/).waitFor();
      await page.goto(base + "/#/p/" + slug);
      await click("#buyrow [data-padd]");
      await click("#checkout");
      await click("#coBody [type=submit]");
      await page.getByText(/due on delivery/).waitFor();
      console.log("Landscape COD",await text());
    }
    for (const [width,height] of [[320,568],[667,375],[1366,768]]) {
      await page.setViewportSize({width,height});
      await page.goto(base+"/#/shop");
      await page.locator("#shGrid .pr").first().waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      console.log("Shop",width,"OK");
    }
    assert.deepEqual(errors,[]);
  } catch(e) {
    console.error(errors);
    const p = browser.contexts()[0]?.pages()[0];
    if (p) console.log(await p.locator("#coBody,#notice,#error").allTextContents());
    throw e;
  } finally { await browser.close(); }
})();
