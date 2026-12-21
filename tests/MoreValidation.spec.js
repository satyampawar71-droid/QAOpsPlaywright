    const {test,expect}=require('@playwright/test')
    // run mutiple test cases parallel froms same files
    test.describe.configure({mode:'parallel'});
    // it will run one after another if one fails rest will be skipped
    //test.describe.configure({mode:'serial'});
    test("Popup Validations",async ({page})=>
    {
      await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
      //await page.goto("https://google.com");
     // await page.goBack();
      //await page .goForward();
      await expect(page.locator("#displayed-text")).toBeVisible();
      await page.locator("#hide-textbox").click();
      await expect(page.locator("#displayed-text")).toBeHidden();
      page.on('dialog',dialog=>dialog.accept());
      await page.getByText("Confirm").click();
      await page.locator("#mousehover").hover();
      const framesPage=await page.frameLocator("#courses-iframe");
      await framesPage.locator("li a[href*='lifetime-access']:visible").click();
      const textCheck=await framesPage.locator(".text h2").textContent();
      console.log(textCheck.split(" ")[1]);
    })

    test('Screenshots & Visual comparison',async({page})=>{

      await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
      await expect(page.locator("#displayed-text")).toBeVisible();
      await page.locator("#displayed-text").screenshot({path:'partialscreenshot.png'});
      await page.locator("#hide-textbox").click();
      await page.screenshot({path:'screenshot.png'});
      await expect(page.locator("#displayed-text")).toBeHidden();

    });

   // screenshot-store-> screenshot->

   test('visual',async({page})=>{

     await page.goto("https://flightware.com/");
     expect(await page.screenshot()).toMatchSnapshot('landing.png');

   })