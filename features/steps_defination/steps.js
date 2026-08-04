const { Given, When, Then } = require('@cucumber/cucumber');
const { chromium } = require('playwright');   // use chromium directly

// Share browser/page across steps using Cucumber's World (this)
Given('a login to Ecommerce application with valid {string} and {string}', async function (username, password) {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    await this.page.goto("https://rahulshettyacademy.com/client");
    await this.page.getByPlaceholder("email@example.com").fill("bishisoumya811@gmail.com");
    await this.page.getByPlaceholder("enter your passsword").fill("Soumya@007");
    await this.page.getByRole("button", { name: "Login" }).click();
});

When('add {string} to the cart', async function (item) {
    await this.page.locator(".card-body b").first().waitFor();
    await this.page.locator(".card-body")
        .filter({ hasText: item })
        .getByRole("button", { name: "Add To Cart" })
        .click();
    await this.page.getByRole("button", { name: "Cart" }).click();
});

Then('verify {string} displayed in the cart', async function (item) {
    const cartItem = await this.page.locator(".cartSection").filter({ hasText: item }).textContent();
    if (!cartItem.includes(item)) {
        throw new Error(`Expected ${item} in cart, but not found`);
    }
});

When('enter valid details and place the order', async function () {
    // Example placeholder actions — adjust selectors to your app
    await this.page.getByPlaceholder("Country").fill("India");
    await this.page.getByRole("button", { name: "Place Order" }).click();
});

Then('verify the order in the order history', async function () {
    await this.page.getByRole("link", { name: "Orders" }).click();
    const orders = await this.page.locator(".orderRow").allTextContents();
    if (orders.length === 0) {
        throw new Error("No orders found in order history");
    }
});
