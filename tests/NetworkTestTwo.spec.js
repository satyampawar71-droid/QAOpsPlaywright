//const {test, expect, request} = require('@playwright/test');
//const{customtest}= require("../utils/fixtures.js");
const { test, expect } = require('@playwright/test');
test('Security test request interception',async({page})=>
{

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator('#userEmail').fill("satyampawar71@gmail.com");
  await page.locator('#userPassword').fill("Satyam@1109");
  await page.locator('#login').click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor();

  await page.locator("button[routerlink*='myorders']").click();

   await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route=>route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})

   )
   await page.locator("button:has-text('View')").first().click();
   await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
})