class OrderSummaryPage{

    constructor(page){
        this.page=page
        this.promoCode=page.getByPlaceholder('Enter promo code')
        this.applyBtn=page.getByRole('button',{name:'Apply'})
        this.placeOrderBtn=page.getByRole('button',{name:'Place Order'})
    }

    async applyCouponCode(promocode){
    await this.promoCode.fill(promocode)
    await this.applyBtn.click()
    }

    async placeOrder(){
        await this.placeOrderBtn.click()
    }
}

module.exports={OrderSummaryPage}