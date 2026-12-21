
import {LoginPage} from './LoginPage';
import {DashboardPage} from './DashboardPage';
import {CheckoutPage} from './CheckoutPage';
import {OrderPageReview} from './OrderReviewPage';
import {Page} from '@playwright/test';

export class POManager
{   
    page:Page;
    loginPage:LoginPage;
    dashboardPage:DashboardPage;
    checkoutPage:CheckoutPage;
    orderReviewPage:OrderPageReview;
   

    
   constructor(page: Page)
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

//module.exports= {POManager};