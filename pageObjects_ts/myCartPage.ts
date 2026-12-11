import {expect,Page,Locator} from '@playwright/test'
export class MyCartPage{
    page:Page;
    checkOut:Locator;
    constructor(page:Page){
        this.page=page
        this.checkOut=page.locator('text=Checkout')
    }

    async verfyIfProductDisplayed(productName:string){
        const bool=await this.getProductLocator(productName).isVisible()
        expect(bool).toBeTruthy()
    }

    async checkoutItem(){
        await this.checkOut.click()
    }
    getProductLocator(productName:string){
        return this.page.locator("h3:has-text('"+productName+"')")
    }


}
