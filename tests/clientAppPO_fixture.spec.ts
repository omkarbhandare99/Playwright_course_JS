import {expect} from '@playwright/test'
import {customtest} from '../utils_ts/test-base'
import { LoginPage } from '../pageObjects_ts/loginPge'
import { dashBoardPage } from '../pageObjects_ts/dashboardPage'
import { MyCartPage } from '../pageObjects_ts/myCartPage'
import { checkOutPage } from '../pageObjects_ts/checkOutPage'
import { ThankYouPage } from '../pageObjects_ts/thankYouPage'
import { YourOrdersPage } from '../pageObjects_ts/yourOrdersPage'
import { OrderSummaryPage } from '../pageObjects_ts/orderSummaryPage'
import {POManager} from '../pageObjects_ts/POManager'


customtest('Client app order purchase', async ({page,testDataForOrder})=>{
    const pomanager=new POManager(page)
    await pomanager.getLoginPage().visitPage(page)
    await pomanager.getLoginPage().validLogin(testDataForOrder.userName,testDataForOrder.passWord)
    await pomanager.getdashBoardPage().searchProductAddtoCart(testDataForOrder.productName)
    await pomanager.getdashBoardPage().navigateToCart()
    await pomanager.getMycartPage().verfyIfProductDisplayed(testDataForOrder.productName)
    await pomanager.getMycartPage().checkoutItem()
    await pomanager.getCheckoutPage().editPersonalInfoandApplyCardDiscount(testDataForOrder.cardNum,testDataForOrder.cardMonth,testDataForOrder.cardDay,testDataForOrder.cardCvv,testDataForOrder.cardName,testDataForOrder.cuponCode)
    await pomanager.getCheckoutPage().shippingInfoandPlaceOrder('ind',testDataForOrder.userName)
    let orderId:any
    orderId=await pomanager.getThankYouPage().validateThankyouMsgandOrderId()
    console.log(orderId)
    await pomanager.getThankYouPage().goToOrdersPage()
    await pomanager.getYourOrdersPage().findOrderClickView(orderId)
    await pomanager.getOrderSummaryPage().confirmId(orderId)

})





















