const{test,expect}=require('@playwright/test');
test('label test',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Student").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.pause();
})