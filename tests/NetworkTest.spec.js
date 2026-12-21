const {test, expect, request} = require('@playwright/test');
const{customtest}= require("../utils/fixtures.js");
const { json } = require('node:stream/consumers');
const fakePayLoadOrders = { data: [], message: "No Orders" };


customtest("Network Response Intercept",async({authenticatedPage})=>
{
    //browser send rquest-> API Gives Response->{}->Response render on the browser

  await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
   async route=>
    {
      const Response=await route.fetch();
      await route.fulfill({Response,json:fakePayLoadOrders});
    }
 
  );
 //authenticatedPage.goto("https://rahulshettyacademy.com/client");
 await authenticatedPage.locator("button[routerlink*='myorders']").click();
  await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
 
 await  console.log(await authenticatedPage.locator(".mt-4").textContent());

})