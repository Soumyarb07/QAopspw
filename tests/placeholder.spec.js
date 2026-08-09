const{test, expect}=require('@playwright/test');
test('placeholder test',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill("bishisoumya811@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Soumya@007");
    await page.getByRole("button", { name: "Login" }).click();
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText: "ZARA COAT 3"}).getByRole("button", { name: "Add To Cart" }).click();
    await page.getByRole("listitem").getByRole('button', { name: "Cart" }).click(); 
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ZARA COAT 3")).toBeVisible(); 
    await page.getByRole("button", { name: "Checkout" }).click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind");
    await page.getByRole("button", { name: " India" }).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible(); 
    const orderidText = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const orderid = orderidText.replace(/[^A-Za-z0-9]/g, '').trim();
    await page.getByRole("button", { name: "ORDERS" }).click();
    await page.waitForSelector("tbody tr", { timeout: 10000 });
    console.log(orderid);
    const orderRow = page.locator("tbody tr").filter({ hasText: orderid });
    await expect(orderRow.first()).toBeVisible({ timeout: 15000 });
    await orderRow.getByRole('button', { name: 'View' }).first().click();

});

