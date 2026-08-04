const { test, expect, request } = require('@playwright/test');
const loginpayload={userEmail:"bishisoumya811@gmail.com", userPassword:"Soumya@007"}
const orderpayload={orders:[{country:"India", productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let token;
let orderid;
test.beforeAll(async ()=>{

    const apicontext= await request.newContext();
    const loginresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        
        {
             data: loginpayload 
            
            })

            expect(loginresponse.ok()).toBeTruthy();
            const loginresponsejson= await loginresponse.json();
             token= loginresponsejson.token;
            console.log(token);

    const orderresponse = await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderpayload,
            headers: {
                Authorization: token,
                contentType: "application/json"
            },
        })

        const orderresponsejson= await orderresponse.json();
        console.log(orderresponsejson);
        orderid=orderresponsejson.orders[0];

});

test('demo test', async ({ page }) =>{
    await page.addInitScript(value=>{
        window.localStorage.setItem("token", value);
    }, token);
    await page.goto("https://rahulshettyacademy.com/client");
    // const Email= page.locator("#userEmail");
    // const Password= page.locator("#userPassword");
    //const products= page.locator(".card-body");
    // const LoginBtn= page.locator("#login");
    //const productname="ZARA COAT 3";
    // await Email.fill("bishisoumya811@gmail.com");
    // await Password.fill("Soumya@007");
    // await LoginBtn.click();
    // await page.waitForLoadState("networkidle"); 
    // await page.locator(".card-body b").first().waitFor();  
    // console.log(await page.locator(".card-body b").allTextContents());
    // const count= await products.count();
    // for(let i=0;i<count;i++){
    //    if(await products.nth(i).locator("b").textContent()=== productname){
    //     await products.nth(i).locator("text= Add To Cart").click();
    //     break;
    //    }

    // }
    // await page.locator("[routerlink*='cart']").click();
    // await page.locator("div li").first().waitFor();
    // const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    // expect(bool).toBeTruthy();
    // await page.locator('button[type="button"]').nth(1).click();
    // await page.locator("input[value='4542 9931 9292 2293']").first().fill("4444333322221111");
    // await page.locator("input[class*='input txt']").nth(1).fill("258");
    // await page.locator("input[class*='input txt']").nth(2).fill("Soumya Ranjan");
    // await page.locator("[Placeholder*=Count]").pressSequentially("Ind");
    // const dropdown= page.locator("section.ta-results");
    // await dropdown.waitFor();
    // const dropdownCount= await dropdown.locator("button").count();
    // for(let i=0;i<dropdownCount;i++){
    //     const text=await dropdown.locator("button").nth(i).textContent();
    //     if(text==" India"){
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }}
    // expect (page.locator("label[type='text']")).toHaveText("bishisoumya811@gmail.com")
    // await page.locator(".action__submit").click();
    // await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // const orderid= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    // console.log(orderid);
    await page.locator("button[routerlink*='myorders']").click();
    // const orderCount= await page.locator("tbody tr").count();
    // for(let i=0;i<orderCount;i++){
    //     const id= await page.locator("tbody tr").nth(i).locator("th").textContent();
    //     if(id==orderid){
    //         await page.locator("tbody tr").nth(i).locator("button").click();
    //         break;
    //             await page.pause();

    //     }
    
  
    

});
