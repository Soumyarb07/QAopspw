class Loginpage {
    constructor(page) {
        this.page = page;
        this.signinbutton = page.locator('#signInBtn');
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.rememberCheckbox = page.locator('[type="checkbox"]');
        this.okButton = page.locator('#okayBtn');
    }

    async goto() {
        await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    }

    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
    }

    async acceptTerms() {
        await this.rememberCheckbox.check();
    }

    async isTermsChecked() {
        return await this.rememberCheckbox.isChecked();
    }

    async submit() {
        await this.signinbutton.click();
    }

    async acceptPopupIfVisible() {
        if (await this.okButton.count() > 0) {
            try {
                await this.okButton.waitFor({ state: 'visible', timeout: 5000 });
            } catch (error) {
                // popup never became visible; continue without failing
            }
            if (await this.okButton.isVisible()) {
                await this.okButton.click();
            }
        }
    }

    async validlogin(username, password) {
        await this.login(username, password);
    }

    async waitForShopPage() {
        await this.page.waitForURL('**/angularpractice/shop', { timeout: 10000 });
    }
}
module.exports = Loginpage;