const {test,expect}=require('@playwright/test')
const { ObjectManger }= require('../pageObjectsPractice/objectManager')
const dataset=JSON.parse(JSON.stringify(require('../Test_Data/orderDetails.json')))

test('test framework',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    const objectManager=new ObjectManger(page)
    await objectManager.landingPage.navigateToWebsite()
    await objectManager.landingPage.searchForProduct(dataset[0].searchText)
    await objectManager.landingPage.chooseDesiredProcuct(dataset[0].productName)
    await objectManager.landingPage.openCartAndProceedCheckout()
    await objectManager.orderSummaryPage.applyCouponCode('rahulshettyacademy')
    await objectManager.orderSummaryPage.placeOrder()
    await objectManager.customerDetails.selectCountryAndProceed()

})