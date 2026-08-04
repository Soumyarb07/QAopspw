const { test, expect } = require('@playwright/test');
test('new tab handle test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const doclink = page.locator("[href*='documents']");
    const [newpage]=await Promise.all([
    context.waitForEvent('page'),
    doclink.click(),])
    const text =await newpage.locator("p.red").textContent();
    const arraytext = text.split("@");
    const domain = arraytext[1].split(" ")[0];
    console.log(domain);
    await page.locator("#username").fill(domain);
    await page.pause();








})