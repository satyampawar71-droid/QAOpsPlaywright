const {test, expect} = require('@playwright/test');


test('Broser Context Playwright test', async ({browser})=>

{
const context = await browser.newContext();
const page =await context.newPage();
const userName=page.locator('input#username');
const signIn=page.locator('#signInBtn');
const password=page.locator("[type*='password']");
const cardTitle =page.locator(".card-body a");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
//csss and xpath
await userName.fill("satyampawar71@gmail.com");
await password.fill("Satyam@123");
await signIn.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await userName.fill("");
await userName.fill("rahulshettyacademy");
await password.fill("");
await password.fill("Learning@830$3mK2");
await signIn.click();
//console.log(await cardTitle.first().textContent());
//console.log(await cardTitle.nth(0).textContent());
const allTitles=await cardTitle.allTextContents();
console.log(allTitles);
});



test('UI Controls', async ({page})=>

{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const userName=page.locator('input#username');
const signIn=page.locator('#signInBtn');
const dropdown= page.locator("select.form-control");
const documentlink= page.locator("[href*='documents-request']");
await dropdown.selectOption("Consultant");
await page.locator(".radiotextsty").last().click();
await page.locator("#okayBtn").click();
console.log(await page.locator(".radiotextsty").last().isChecked());
await expect(page.locator(".radiotextsty").last()).toBeChecked();
await page.locator("#terms").click();
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck();
expect(await page.locator("#terms").isChecked()).toBeFalsy();
await expect(documentlink).toHaveAttribute("class","blinkingText");

});

test('Child windows handling', async ({browser})=>
{
const context = await browser.newContext();
const page =await context.newPage();
const userName=page.locator('input#username');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentlink= page.locator("[href*='documents-request']");

const[newPage]= await Promise.all(
[
context.waitForEvent('page'),//listen for new page
documentlink.click(), //new page is open
])
const text= await newPage.locator("p.red").textContent();
console.log(text);
const arrayText=text.split("@");
const domain=arrayText[1].split(" ")[0];
console.log(domain);
await userName.fill(domain);
console.log(await userName.inputValue());
});