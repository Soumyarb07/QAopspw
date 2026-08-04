class DashboardPage {

    constructor(page)
    {
        this.products= page.locator(".card-body");
        this.producttext= page.locator(".card-body b");
        this.cart= page.locator("[routerlink*='cart']");
    }
}

module.exports=DashboardPage;