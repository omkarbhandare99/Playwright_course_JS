import {Page,Locator} from '@playwright/test'
export class OrderSummaryPage{

    page:Page
    promoCode:Locator
    applyBtn:Locator
    placeOrderBtn:Locator

    constructor(page:Page){
        this.page=page
        this.promoCode=page.getByPlaceholder('Enter promo code')
        this.applyBtn=page.getByRole('button',{name:'Apply'})
        this.placeOrderBtn=page.getByRole('button',{name:'Place Order'})
    }

    async applyCouponCode(promocode:string){
    await this.promoCode.fill(promocode)
    await this.applyBtn.click()
    }

    async placeOrder(){
        await this.placeOrderBtn.click()
    }
}

module.exports={OrderSummaryPage}