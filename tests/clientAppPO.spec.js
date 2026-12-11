const {test,expect}=require('@playwright/test')
const { LoginPage } = require('../pageObjects/loginPge')
const { dashBoardPage } = require('../pageObjects/dashboardPage')
const { MyCartPage } = require('../pageObjects/myCartPage')
const { checkOutPage } = require('../pageObjects/checkoutPage')
const { ThankYouPage } = require('../pageObjects/thankYouPage')
const { YourOrdersPage } = require('../pageObjects/yourOrdersPage')
const { OrderSummaryPage } = require('../pageObjects/orderSummaryPage')
const { POManager } = require('../pageObjects/POManager')
// Json -> String -> js object
const dataset=JSON.parse(JSON.stringify(require('../utils/PlaceOrderData.json')))


for (const data of dataset){
test(`Client app order purchase for ${data.productName}`, async ({page})=>{
    const pomanager=new POManager(page)
    await pomanager.getLoginPage().visitPage()
    await pomanager.getLoginPage().validLogin(data.userName,data.passWord)
    await pomanager.getdashBoardPage().searchProductAddtoCart(data.productName)
    await pomanager.getdashBoardPage().navigateToCart()
    await pomanager.getMycartPage().verfyIfProductDisplayed(data.productName)
    await pomanager.getMycartPage().checkoutItem()
    await pomanager.getCheckoutPage().editPersonalInfoandApplyCardDiscount(data.cardNum,data.cardMonth,data.cardDay,data.cardCvv,data.cardName,data.cuponCode)
    await pomanager.getCheckoutPage().shippingInfoandPlaceOrder('ind',data.userName)
    const orderId=await pomanager.getThankYouPage().validateThankyouMsgandOrderId()
    console.log(orderId)
    await pomanager.getThankYouPage().goToOrdersPage()
    await pomanager.getYourOrdersPage().findOrderClickView(orderId)
    await pomanager.getOrderSummaryPage().confirmId(orderId)

})
}




















