const{Before, After, Status, BeforeStep,AfterStep}= require('@cucumber/cucumber');
const playwright = require('@playwright/test');
const {POManager}= require('../../pageobjects/POManager')
Before(async function () {
    this.browser = await playwright.chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this. poManager = new POManager(this.page);

});
BeforeStep(async function () {
    console.log("Before Step Execution");
});

// Executes after every step
AfterStep(async function ({result}) {
    console.log("After Step Execution");

    if(result.status===Status.FAILED)
    {
        await this.page.screenshot({path: 'screenshotfeaturecucumber.png'});
    }
});

After(async function (scenario) {
    console.log("Am last to exeucte in the After annotations");
});