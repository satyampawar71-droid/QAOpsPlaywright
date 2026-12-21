
import {test, expect} from '@playwright/test';
import{customtest}from '../utils_TypeScript/test-base';
import {POManager} from '../pageobjects_TypeScript/POManager';
import dataset from '../utils/placeOrderTestData.json';
//json-> String->js objects



for(const data of dataset)
{
test(` @Web 1st Assignment on playwright for ${data.productName}`,async ({browser})=>
{

  const context= await browser.newContext();
  const page= await context.newPage();
  const poManager = new POManager(page);
  
  const loginPage= poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(data.username,data.password);
  
  const dashboardPage= poManager.getDashboardPage();
  await  dashboardPage.searchProductAddCart(data.productName)
  await   dashboardPage.navigateToCart();
  
 const checkoutPage= poManager.getcheckoutPage();
 await checkoutPage.detailsFillsAndCheckout(data.username,data.productName);

  const orderReviewPage= poManager.getorderReviewPage();
  await orderReviewPage.reviewOderPage();
  await orderReviewPage.confirmOrderId();
 
});
}

customtest(`2nd Assignment on playwright`,async ({browser, testDataForOrder})=>
{

  const context= await browser.newContext();
  const page= await context.newPage();
  const poManager = new POManager(page);
  
  const loginPage= poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(testDataForOrder.username
    ,testDataForOrder.password);
  
  const dashboardPage= poManager.getDashboardPage();
  await  dashboardPage.searchProductAddCart(testDataForOrder.productName)
  await   dashboardPage.navigateToCart();

});

