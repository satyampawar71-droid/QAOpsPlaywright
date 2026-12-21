# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: CleintApp.specPageObjectImplementationa.spec.js >>  @Web 1st Assignment on playwright for ZARA COAT 3
- Location: tests\CleintApp.specPageObjectImplementationa.spec.js:11:1

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for locator('div li').first() to be visible

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e5]:
    - generic [ref=e7]:
      - link "Automation Automation Practice":
        - /url: ""
        - generic [ref=e8] [cursor=pointer]:
          - heading "Automation" [level=3] [ref=e9]
          - paragraph [ref=e10]: Automation Practice
    - text: 
    - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
      - /url: /hyd-qa-summit
    - list [ref=e12]:
      - listitem [ref=e13] [cursor=pointer]:
        - button " HOME" [ref=e14]:
          - generic [ref=e15]: 
          - text: HOME
      - listitem
      - listitem [ref=e16] [cursor=pointer]:
        - button " ORDERS" [ref=e17]:
          - generic [ref=e18]: 
          - text: ORDERS
      - listitem [ref=e19] [cursor=pointer]:
        - button " Cart" [ref=e20]:
          - generic [ref=e21]: 
          - text: Cart
      - listitem [ref=e22] [cursor=pointer]:
        - button "Sign Out" [ref=e23]:
          - generic [aria-hidden] [ref=e24]: 
          - text: Sign Out
  - generic [ref=e25]:
    - generic [ref=e26]:
      - heading "My Cart" [level=1] [ref=e27]
      - button "Continue Shopping❯" [ref=e28] [cursor=pointer]
    - heading "No Products in Your Cart !" [level=1] [ref=e30]
```

# Test source

```ts
  1  | 
  2  | const { expect } = require('@playwright/test');
  3  | 
  4  | class CheckoutPage {
  5  | 
  6  |     constructor(page) {
  7  |         this.page = page;
  8  | 
  9  |         this.checkout = page.locator("text=Checkout");
  10 |         this.cartProducts = page.locator("div li");
  11 |         this.countryInput = page.locator("[placeholder*='Country']");
  12 |         this.dropdown = page.locator(".ta-results");
  13 |         this.countryOptions = this.dropdown.locator("button");
  14 |          this.submit = page.locator(".action__submit");
  15 |         this.userEmail = page.locator("div.user__name input[type='text']");
  16 | 
  17 |     }
  18 | 
  19 |     async detailsFillsAndCheckout(username, productName) {
  20 | 
> 21 |         await this.cartProducts.first().waitFor();
     |                                         ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  22 | 
  23 |         await expect(
  24 |             this.page.locator(`h3:has-text("${productName}")`)
  25 |         ).toBeVisible();
  26 | 
  27 |         await this.checkout.click();
  28 | 
  29 |         await this.countryInput.pressSequentially("ind", { delay: 150 });
  30 | 
  31 |         await this.dropdown.waitFor();
  32 | 
  33 |         const optionsCount = await this.countryOptions.count();
  34 | 
  35 |         for (let i = 0; i < optionsCount; i++) {
  36 | 
  37 |             const text = await this.countryOptions.nth(i).textContent();
  38 | 
  39 |             if (text.trim() === "India") {
  40 |                 await this.countryOptions.nth(i).click();
  41 |                 break;
  42 |             }
  43 |         }
  44 | 
  45 |        await expect(this.userEmail).toHaveValue(username);
  46 | 
  47 |         await this.submit.click();
  48 |     }
  49 | }
  50 | 
  51 | module.exports = { CheckoutPage };
  52 | 
```