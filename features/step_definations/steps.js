const {Given, When, Then}=require('@cucumber/cucumber')
const { POManager } = require('../../pageObjects/POManager')
const {expect}=require('@playwright/test')
const playwright=require('@playwright/test')

Given('Login to Ecommerce application with {string} and {string}',{timeout:100*1000}, async function (username, password) {
    this.userName = username;
    await this.pomanager.getLoginPage().visitPage()
    await this.pomanager.getLoginPage().validLogin(username,password)
});


When('Add {string} to cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
    await this.pomanager.getdashBoardPage().searchProductAddtoCart(productName)
    await this.pomanager.getdashBoardPage().navigateToCart()
    
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
    await this.pomanager.getMycartPage().verfyIfProductDisplayed(productName)
    await this.pomanager.getMycartPage().checkoutItem()
});


When(
  'Enter details {string},{string},{string},{string},{string},{string} and place the order',
  { timeout: 100 * 1000 },
  async function (cardNum, cardMonth, cardDay, cardCvv, cardName, cuponCode) {

    await this.pomanager
      .getCheckoutPage()
      .editPersonalInfoandApplyCardDiscount(
        cardNum,
        cardMonth,
        cardDay,
        cardCvv,
        cardName,
        cuponCode
      );

    await this.pomanager
      .getCheckoutPage()
      .shippingInfoandPlaceOrder('ind', this.userName);

    this.orderId = await this.pomanager
      .getThankYouPage()
      .validateThankyouMsgandOrderId();

    console.log(this.orderId);

    await this.pomanager.getThankYouPage().goToOrdersPage();
  }
);

Then('Verify order is present in order history', async function () {
  // Write code here that turns the phrase above into concrete actions
    await this.pomanager.getYourOrdersPage().findOrderClickView(this.orderId)
    await this.pomanager.getOrderSummaryPage().confirmId(this.orderId)
});


Given('Login to Ecommerce2 application with {string} and {string}', async function (username,password) {
  // Write code here that turns the phrase above into concrete actions
  const signIn=this.page.locator("[type='submit']")
  const cardTitles=this.page.locator('.card-body a')
  await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/')
  await this.page.locator('input#username').fill(username)
  await this.page.locator('[name="password"]').fill(password)
  await signIn.click()
});

Then('Verify Error message is displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
  console.log(await this.page.locator("[style*='block']").textContent())
  await expect(this.page.locator("[style*='block']")).toContainText('Incorrect')
});





