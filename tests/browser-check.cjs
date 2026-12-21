// Browser smoke and accessibility checks for the public static demo.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const axeModule = require("@axe-core/playwright");
const AxeBuilder = axeModule.default || axeModule;

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    const baseUrl = process.env.BASE_URL || "http://127.0.0.1:4173/docs/";

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    assert.match(await page.title(), /Remote Job Fit/i);
    assert.ok(await page.locator("h1").first().isVisible());

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((item) =>
      ["critical", "serious"].includes(item.impact),
    );
    if (blocking.length) {
      const details = blocking.flatMap((item) => item.nodes.map((node) => `${item.id}: ${item.help} | ${node.target.join(", ")} | ${node.failureSummary || node.html}`)).join("\n");
      throw new Error(`axe found serious or critical accessibility issues:\n${details}`);
    }

    await page.locator("#analyze").click();
    assert.ok((await page.locator("#results").innerText()).trim().length > 0);
    await page.locator("#demo-language").click();
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    console.log(`Remote Job Fit browser checks passed (${results.violations.length} non-blocking accessibility violation(s)).`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
