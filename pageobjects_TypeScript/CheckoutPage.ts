
import {test, expect, Locator,Page} from '@playwright/test';

export class CheckoutPage {
     page:Page;
     checkout:Locator;
     cartProducts:Locator;
     countryInput:Locator;
     dropdown:Locator;
     countryOptions:Locator;
     submit:Locator;
     userEmail:Locator;

    constructor(page:Page) {
        this.page = page;

        this.checkout = page.locator("text=Checkout");
        this.cartProducts = page.locator("div li");
        this.countryInput = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.countryOptions = this.dropdown.locator("button");
         this.submit = page.locator(".action__submit");
        this.userEmail = page.locator("div.user__name input[type='text']");

    }

    async detailsFillsAndCheckout(username:string, productName:string) {

        await this.cartProducts.first().waitFor();

        await expect(
            this.page.locator(`h3:has-text("${productName}")`)
        ).toBeVisible();

        await this.checkout.click();

        await this.countryInput.pressSequentially("ind", { delay: 150 });

        await this.dropdown.waitFor();

        const optionsCount = await this.countryOptions.count();

        for (let i = 0; i < optionsCount; i++) {

           const text = await this.countryOptions.nth(i).innerText();

            if (text.trim() === "India") {
                await this.countryOptions.nth(i).click();
                break;
            }
        }

       await expect(this.userEmail).toHaveValue(username);

        await this.submit.click();
    }
}

//module.exports = { CheckoutPage };
