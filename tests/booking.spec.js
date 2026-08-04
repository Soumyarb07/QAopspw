const {test, expect} = require('@playwright/test');
const { assert } = require('node:console');
test('booking test', async ({ page }) => {
    await page.goto("https://eventhub.rahulshettyacademy.com/");
     await page.getByPlaceholder("you@email.com").fill("bishisoumya811@gmail.com");
     await page.locator("#password").fill("Soumya@007");
     await page.locator("#login-btn").click();
    await expect(page.getByText("Amazing Events")).toBeVisible();
    // await page.locator("button").filter({ hasText: "Admin" }).nth(0).click();
    // await page.click("text=Manage Events");
    // await page.locator("#event-title-input").fill("Soumya's Event");
    // await page.getByPlaceholder("Describe the event…").fill("This is a test event created by Soumya.");
    // await page.locator("#city").fill("Delhi");
    // await page.locator("#venue").fill("India Gate");
    // await page.getByLabel("Event Date & Time").fill("2026-05-30T18:00");
    // await page.getByPlaceholder("0.00").fill("500");
    // await page.getByLabel("Total Seats").fill("500");
    // await page.locator("#add-event-btn").click();
    await page.locator("#nav-events").click();
    await page.locator("#book-now-btn").nth(3).click();
    assert.equal(await page.locator("#ticket-count").textContent(), "1");


}); 
