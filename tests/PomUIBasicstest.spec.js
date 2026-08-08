const {test, expect}= require('@playwright/test');
const {Pommanager}= require('../pageobject/Pommanager');
const testData = JSON.parse(JSON.stringify(require('../utils/PomUIbasictestdata.json')));
for(const data of testData){
    

test(`app login with ${data.username} and ${data.password}`, async({page})=>
{
    //const context = await browser.newContext();
    //const page= await context.newPage();
     
    //const username= "rahulshettyacademy";
    //const password= "Learning@830$3mK2";
    //const signInBtn= page.locator('#signInBtn');
    const cardTitles= page.locator(".card-body a");
    const dropdown= page.locator("select.form-control");
    const documentslink= page.locator("[href*='documents']");
    const pommanager= new Pommanager(page);
    const loginpage= pommanager.getLoginpage();
    await loginpage.goto();
    await loginpage.validlogin(data.username, data.password);
    const dashboardpage= pommanager.getDashboardpage();
    console.log(await page.title(""));
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
   // await username.fill("rahulshettyacadem");
    //await page.locator('#password').fill("Learning@830$3mK2");
    // await signInBtn.click();
    // console.log(await page.locator("[style*='block']").textContent());
    // expect( await page.locator("[style*='block']").textContent()).toBe("Incorrect username/password.");
    // await username.fill("");
    // await username.fill("rahulshettyacademy");
    // await signInBtn.click();
    // console.log(await page.locator(".card-body a").nth(0).textContent());
    // console.log(await page.locator(".card-body a").nth(1).textContent());
    // console.log(await cardTitles.allTextContents());
    //await dropdown.selectOption("consult");
    //await page.locator(".radiotextsty").nth(1).click();
    //await page.locator("#okayBtn").click();
    //await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();
    //console.log(await page.locator(".radiotextsty").nth(1).isChecked());
    await page.locator('[type="checkbox"]').click();
    await expect(page.locator('[type="checkbox"]')).toBeChecked();
    await page.locator('[type="checkbox"]').uncheck();
    await expect(page.locator('[type="checkbox"]')).not.toBeChecked();
    console.log(await page.locator('[type="checkbox"]').isChecked());
    await expect(documentslink).toHaveAttribute('class', "blinkingText");

    //await page.pause();




}


);
}
