const {test, expect} = require('@playwright/test');
let webContext;
test.beforeAll(async({browser})=>
{

const context= await browser.newContext();
const page= await context.newPage();
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator('#userEmail').fill("satyampawar71@gmail.com");
  await page.locator('#userPassword').fill("Satyam@1109");
  await page.locator('#login').click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor();
  await context.storageState({path:'state.json'});
webContext=await browser.newContext({storageState:'state.json'});

})

test('1st Assignment on playwright',async ()=>
{
  const email= "satyampawar71@gmail.com";
  const page = await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  const products= page.locator(".card-body ");
  const productName='ZARA COAT 3';
  
  const allTitles= await page.locator('.card-body b').allTextContents();
  console.log(allTitles);console.log(allTitles);
  const count= await products.count();
  for(let i=0; i<count; i++)
  {
   if(await products.nth(i).locator("b").textContent() == productName)
   {
      await products.nth(i).locator("text= Add To Cart").click();
      break;
   }
  }
  //await page.pause();
  await page.locator("[routerlink*='cart']").click();
  await  page.locator("div li").first().waitFor();
const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
  const dropdown= page.locator(".ta-results");
  await dropdown.waitFor();
const optionsCount=await dropdown.locator("button").count();
for(let i=0;i<optionsCount;++i)
{
const  text = await dropdown.locator("button").nth(i).textContent();
 if(text===" India")
 {
 await  dropdown.locator("button").nth(i).click();
 break;
 }
}
await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
const orderID=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log(orderID);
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
expect(orderID.includes(orederIDDetails)).toBeTruthy();

await page.pause();
});

test('Test case 2',async ()=>
{
  const email= "satyampawar71@gmail.com";
  const page = await webContext.newPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  const products= page.locator(".card-body ");
  const productName='ZARA COAT 3';
  const allTitles= await page.locator('.card-body b').allTextContents();
  console.log(allTitles);
});