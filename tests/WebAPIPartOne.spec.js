 const {test, expect, request} = require('@playwright/test');
const loginPayload={userEmail: "satyampawar71@gmail.com", userPassword: "Satyam@1109"};
const oderPayLoad={orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let orderID;
let token;
test.beforeAll (async()=>
{
    //Login API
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





});

test('Client App login',async ({page})=>
{
   await page.addInitScript(value=> {

    window.localStorage.setItem('token',value);
   },token);
  

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();

const rows= await page.locator("tbody tr");

 for(let i=0; i< await rows.count();++i)
 {
    const rowOrderID =await rows.nth(i).locator("th").textContent();
    if(orderID.includes(rowOrderID))
    {
       await rows.nth(i).locator("button").first().click();
       break;
    }
 }
 const orederIDDetails=await page.locator(".col-text").textContent();
 await page.pause();
expect(orderID.includes(orederIDDetails)).toBeTruthy();


});