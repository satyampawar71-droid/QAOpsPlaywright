const {test, expect} = require('@playwright/test');


test('1st Assignment on playwright',async ({browser})=>
{
  const context= await browser.newContext();
  const page= await context.newPage();
  const email= "satyampawar71@gmail.com";
  const products= page.locator(".card-body ");
  const productName='ZARA COAT 3';
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.getByPlaceholder("email@example.com").fill(email);
  await page.getByPlaceholder("enter your passsword").fill("Satyam@1109");
  await page.getByRole('button',{name:"Login"}).click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor();
  await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();
   
  await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click(); 
  await  page.locator("div li").first().waitFor();

  await expect(page.getByText("ZARA COAT 3")).toBeVisible();
  await page.getByRole('button',{name:"Checkout"}).click();
  await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:150});
  await page.getByRole('button',{name:"India"}).nth(1).click();
  //const dropdown= page.locator(".ta-results");
  //await dropdown.waitFor();
  await page.getByText("Place Order ").click();
  await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

});