

import {test, expect, Locator,Page} from '@playwright/test';


export class OrderPageReview {
      page:Page;
      heroPrimary:Locator;
      orderID:Locator;
      myOrdersButton:Locator;
      rows:Locator;
      orderIdValue: string = '';
    constructor(page:Page) {
        this.page = page;

        this.heroPrimary = page.locator(".hero-primary");
        this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");
        this.myOrdersButton = page.locator("button[routerlink*='myorders']");
        this.rows = page.locator("tbody tr");
    }

    async reviewOderPage() {

        await expect(this.heroPrimary).toHaveText(" Thankyou for the order. ");

       this.orderIdValue =((await this.orderID.textContent()) ?? "").replace(/\|/g, "").trim();

        console.log(this.orderIdValue);

        await this.myOrdersButton.click();

        await this.page.locator("tbody").waitFor();

        const rows = this.rows;

        for (let i = 0; i < await rows.count(); ++i) {

        const rowOrderID = await rows.nth(i).locator("th").innerText();

            if (this.orderIdValue.includes(rowOrderID.trim())) {

                await rows.nth(i).locator("button").first().click();

                break;
            }
        }
    }

    async confirmOrderId() {

        const orderIDDetails = (await this.page.locator(".col-text").innerText()).replace(/\|/g, "").trim();

        expect(this.orderIdValue.trim()).toBe(orderIDDetails);

        await this.page.pause();
    }
}

//module.exports = { OrderPageReview };
