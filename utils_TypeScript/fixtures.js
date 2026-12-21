const { test, expect, request } = require('@playwright/test');
//const base= require('@playwright/test');

const loginPayload={userEmail: "satyampawar71@gmail.com", userPassword: "Satyam@1109"};
const oderPayLoad={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let orderID;
let token;
exports.customtest = test.extend(
//exports.customtest=base.test.extend(
{
 authenticatedPage: async ({browser},use)=>
 {
    
  const context= await browser.newContext();
  const page= await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator('#userEmail').fill("satyampawar71@gmail.com");
  await page.locator('#userPassword').fill("Satyam@1109");
  await page.locator('#login').click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor();
  await use(page);
//tear down
   await context.close();


 },

 createOrder: async ({},use)=>
 {
    const apiContext=await request.newContext();
      const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
           {
               data:loginPayload
           
           }
       
       );
       expect((loginResponse).ok()).toBeTruthy();
       console.log(await loginResponse.json());
       const loginResponseJson=await loginResponse.json();
       token =loginResponseJson.token;
       console.log(token);
   
   
      const orderResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
           {
   
             data:oderPayLoad,
             headers:
             {
                'Authorization': token,
                'Content-type':'application/json'
             },
   
           })
   
           const orderResponseJson= await orderResponse.json();
           console.log(orderResponseJson);
           orderID = orderResponseJson.orders[0];

           await use ({token, orderID});
          //tear down
          
   


 },
 
 testDataForOrder:
 {

       productName:'ADDIDAS ORIGINAL',
       userName:'Satyam',
       userPassword:'Pasword'


 }
}


)