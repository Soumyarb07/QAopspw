class Loginpage{

    constructor(page)
    {
        this.page=page;
        this.signinbutton=page.locator('#signInBtn');
        this.username= page.locator('#username');
        this.password= page.locator('#password');
    }

    async goto()
    {
        await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    }

    async validlogin(username,password)
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signinbutton.click();
        await this.page.waitForLoadState('networkidle');
        //await this.calender
    }
}
module.exports=Loginpage;