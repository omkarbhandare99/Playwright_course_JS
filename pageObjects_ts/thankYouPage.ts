import {expect,Page, Locator} from '@playwright/test'
export class ThankYouPage{
    thankYouMsg:Locator
    orderId:Locator
    ordersPage:Locator
    ordersTable:Locator
    constructor(page:Page){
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




