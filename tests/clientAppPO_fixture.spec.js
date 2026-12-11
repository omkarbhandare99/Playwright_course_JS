const {expect}=require('@playwright/test')
const {customtest}=require('../utils/test-base')
const { POManager } = require('../pageObjects/POManager')


customtest('Client app order purchase', async ({page,testDataForOrder})=>{
    const pomanager=new POManager(page)
    await pomanager.getLoginPage().visitPage()
    await pomanager.getLoginPage().validLogin(testDataForOrder.userName,testDataForOrder.passWord)
    await pomanager.getdashBoardPage().searchProductAddtoCart(testDataForOrder.productName)
    await pomanager.getdashBoardPage().navigateToCart()
    await pomanager.getMycartPage().verfyIfProductDisplayed(testDataForOrder.productName)
    await pomanager.getMycartPage().checkoutItem()
    await pomanager.getCheckoutPage().editPersonalInfoandApplyCardDiscount(testDataForOrder.cardNum,testDataForOrder.cardMonth,testDataForOrder.cardDay,testDataForOrder.cardCvv,testDataForOrder.cardName,testDataForOrder.cuponCode)
    await pomanager.getCheckoutPage().shippingInfoandPlaceOrder('ind',testDataForOrder.userName)
    const orderId=await pomanager.getThankYouPage().validateThankyouMsgandOrderId()
    console.log(orderId)
    await pomanager.getThankYouPage().goToOrdersPage()
    await pomanager.getYourOrdersPage().findOrderClickView(orderId)
    await pomanager.getOrderSummaryPage().confirmId(orderId)

})





















