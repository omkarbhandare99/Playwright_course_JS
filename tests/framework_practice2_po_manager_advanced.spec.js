const {test,expect}=require('../fixture_test/fixture')
const dataset=JSON.parse(JSON.stringify(require('../Test_Data/orderDetails.json')))

test('test framework',async({ objectManager })=>{
    await objectManager.landingPage.navigateToWebsite()
    await objectManager.landingPage.searchForProduct(dataset[0].searchText)
    await objectManager.landingPage.chooseDesiredProcuct(dataset[0].productName)
    await objectManager.landingPage.openCartAndProceedCheckout()
    await objectManager.orderSummaryPage.applyCouponCode('rahulshettyacademy')
    await objectManager.orderSummaryPage.placeOrder()
    await objectManager.customerDetails.selectCountryAndProceed()

})