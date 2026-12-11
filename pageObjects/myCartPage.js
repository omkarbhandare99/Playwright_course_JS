const {expect}=require('@playwright/test')
class MyCartPage{

    constructor(page){
        this.page=page
        this.checkOut=page.locator('text=Checkout')
    }

    async verfyIfProductDisplayed(productName){
        const bool=await this.getProductLocator(productName).isVisible()
        expect(bool).toBeTruthy()
    }

    async checkoutItem(){
        await this.checkOut.click()
    }
    getProductLocator(productName){
        return this.page.locator("h3:has-text('"+productName+"')")
    }


}
module.exports={MyCartPage}