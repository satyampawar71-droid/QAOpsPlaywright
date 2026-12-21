const { setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(60 * 1000);
const{When, Then, Given}= require('@cucumber/cucumber');
const {POManager}= require('../../pageobjects/POManager')
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');

Given('Login to the Ecommerce application with {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  this.username = username;
  const loginPage=  this. poManager.getLoginPage();
  await loginPage.goTo();
  await loginPage.validLogin(username,password);
  
});


When('Add {string} to cart', async function (string) {
  // Write code here that turns the phrase above into concrete actions
   const dashboardPage=  this. poManager.getDashboardPage();
  await  dashboardPage.searchProductAddCart(string)
  await   dashboardPage.navigateToCart();
  this.productName = string;
});

Then('Verify {string} is displayed in the cart', async function (string) {
  // Write code here that turns the phrase above into concrete actions
  const checkoutPage=  this. poManager.getcheckoutPage();
 await checkoutPage.detailsFillsAndCheckout(this.username, this.productName);
});

When('Enter valid details and place the order and verify orderhistorypage', async function () {
  // Write code here that turns the phrase above into concrete actions
  const orderReviewPage=  this. poManager.getorderReviewPage();
  await orderReviewPage.reviewOderPage();
  await orderReviewPage.confirmOrderId();
});




// different Error validations
Given('Login to the Ecommerce different application with {string} and {string}', async function (username, password) {

    console.log("Given step executed");

    const userName = this.page.locator('input#username');
    const signIn = this.page.locator('#signInBtn');
    const passwordField = this.page.locator("[type*='password']");

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await userName.fill(username);
    await passwordField.fill(password);
    await signIn.click();
});

When('verify Error message is displayed', async function () {

    // Your error message verification code here
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');

});
