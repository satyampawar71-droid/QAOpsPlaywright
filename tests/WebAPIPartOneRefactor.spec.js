 const {test, expect, request} = require('@playwright/test');
 const{customtest}= require("../utils/fixtures.js");
const loginPayload={userEmail: "satyampawar71@gmail.com", userPassword: "Satyam@1109"};
const oderPayLoad={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let orderID;
let token;


customtest(`@API Client App login`,async ({page,createOrder})=>
{
   await page.addInitScript(value=> {

    window.localStorage.setItem('token',value);
   },createOrder.token);
  

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();

const rows= await page.locator("tbody tr");

await page.locator("tbody tr").filter({hasText :createOrder.orderID})
.getByRole("button",{name:"View"}).click();

 const orederIDDetails=await page.locator(".col-text").textContent();
 await page.pause();
expect(createOrder.orderID.includes(orederIDDetails)).toBeTruthy();


});