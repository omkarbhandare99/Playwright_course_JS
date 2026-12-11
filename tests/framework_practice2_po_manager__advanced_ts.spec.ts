
import { test, expect } from '../fixture_test/fixture1'

interface OrderDetails {
    searchText: string;
    productName: string;
}

const dataset: OrderDetails[] = require('../Test_Data/orderDetails.json');

test('test framework', async ({ objectManager }) => {

    await objectManager.landingPage.navigateToWebsite();
    await objectManager.landingPage.searchForProduct(dataset[0].searchText);
    await objectManager.landingPage.chooseDesiredProcuct(dataset[0].productName);
    await objectManager.landingPage.openCartAndProceedCheckout();
    await objectManager.orderSummaryPage.applyCouponCode('rahulshettyacademy');
    await objectManager.orderSummaryPage.placeOrder();
    await objectManager.customerDetails.selectCountryAndProceed();

});
