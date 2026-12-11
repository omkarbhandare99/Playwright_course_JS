const {expect}=require('@playwright/test')
class OrderSummaryPage{
    constructor(page){
        this.confirmationId=page.locator('div.col-text')
    }

    async confirmId(orderId){
        const summeryPageOrderID=await this.confirmationId.textContent()
        await expect(orderId.includes(summeryPageOrderID)).toBeTruthy()
    }
}
module.exports={OrderSummaryPage}