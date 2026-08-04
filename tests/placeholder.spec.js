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
    const orderid= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    await page.getByRole("button", { name: "ORDERS" }).click();
    console.log(orderid);
    await page.locator("tbody tr").filter({hasText: orderid}).locator("button", { name: "View" }).click();

});

