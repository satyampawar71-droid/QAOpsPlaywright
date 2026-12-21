 const {test, expect, request} = require('@playwright/test');
 const{customtest}= require("../utils/fixtures.js");

 customtest("fixtures Demo",async({authenticatedPage,createOrder,testDataForOrder})=>
    {
   //Login to Application/create order and verify if the order is created.
      authenticatedPage.goto("https://rahulshettyacademy.com/client");
      await authenticatedPage.locator("button[routerlink*='myorders']").click();
      await authenticatedPage.locator("tbody").waitFor();
     
      await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible();
       
      console.log(testDataForOrder.productName);
    })