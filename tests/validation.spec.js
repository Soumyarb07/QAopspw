const {test,expect}=require('@playwright/test');
test('validation test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framepage= page.frameLocator("#courses-iframe");
    await framepage.locator("li a[href='lifetime-access']:visible").click();
    const textCheck = await framepage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
});