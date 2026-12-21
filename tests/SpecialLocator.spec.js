const {test, expect} = require('@playwright/test');


test('Playwright special locator', async ({page})=>

{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Satyam@1109");
    await page.getByRole("button", {name:'submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    // 5 second default timeout for expect assertions
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000});
    await page.getByRole("link",{name:"shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
});


test('Playwright test level timeouts', async ({page})=>

{   
    //priority=> Global->Test->Steps
    test.setTimeout(60000);// to complete compelte test hence if our test taking more that config time we should use
    const slowExpect=expect.configure({timeout:9000});// Test level Timeouts
    page.setDefaultTimeout(90000);
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("Satyam@1109");
    await page.getByRole("button", {name:'submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();

    // 5 second default timeout for expect assertions=> Step Level
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link",{name:"shop"}).click({timeout:15000});
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();
});
