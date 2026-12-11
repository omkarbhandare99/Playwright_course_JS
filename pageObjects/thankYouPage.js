const {expect}=require('@playwright/test')
class ThankYouPage{

    constructor(page){
        this.thankYouMsg=page.locator('h1.hero-primary')
        this.orderId=page.locator("label.ng-star-inserted")
        this.ordersPage=page.locator("button[routerlink*='myorders']")
        this.ordersTable=page.locator('tbody')
    }

    async validateThankyouMsgandOrderId(){
        await expect(this.thankYouMsg).toHaveText(' Thankyou for the order. ')
        return await this.orderId.textContent()
    }
    
    async goToOrdersPage(){
        await this.ordersPage.click()
        await this.ordersTable.waitFor()
    }
}
module.exports={ThankYouPage}




