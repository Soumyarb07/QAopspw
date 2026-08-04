const Loginpage = require("./Loginpage");
const DashboardPage = require("./Dashboardpage");
class Pommanager{
constructor(page)
{
    this.page=page;
    this.loginpage= new Loginpage(this.page);
    this.dashboardpage= new DashboardPage(this.page);


}
getLoginpage()
{
    return this.loginpage;
}
getDashboardpage()
{
    return this.dashboardpage; 
}
}
module.exports={Pommanager};