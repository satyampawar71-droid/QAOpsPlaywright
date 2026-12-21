const {LoginPage}=require('./LoginPage')
const {DashboardPage}= require('./DashboardPage')
const {CheckoutPage} = require('./CheckoutPage')
const {OrderPageReview} = require('./OrderReviewPage');
class POManager
{

   constructor(page)
   {    this.page=page;
        this.loginPage= new LoginPage(this.page);
        this.dashboardPage= new DashboardPage(this.page);
        this.checkoutPage= new CheckoutPage(this.page);
        this.orderReviewPage = new OrderPageReview(this.page);
   }

getLoginPage()
{
    return  this.loginPage;
}
getDashboardPage()
{
    return   this.dashboardPage;
}
getcheckoutPage()
{
    return  this.checkoutPage;
}

getorderReviewPage()
{
  return  this.orderReviewPage;

}


}   

module.exports= {POManager};