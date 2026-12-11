class LandingPage{

    constructor(page){
        this.page=page
        this.searchBar=page.getByPlaceholder('Search for Vegetables and Fruits')
        this.allProducts=page.locator('div.product:visible')
        this.cartIcon=page.locator('a.cart-icon')
        this.proceedToCheckout=page.getByText('PROCEED TO CHECKOUT')
    }

    async navigateToWebsite(){
        await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')
    }
    
    async searchForProduct(searchText){
        await this.searchBar.fill(searchText)
    }

    async chooseDesiredProcuct(productName){
        const all_products=await this.allProducts
        let allProdCount=await all_products.count()
        for(let i=0;i<allProdCount;i++){
            const product=await all_products.nth(i).locator('h4.product-name').textContent()
            if(product.includes(productName)){
                await all_products.nth(i).locator('button').click()
                break
            }
        }
    }

    async openCartAndProceedCheckout(){
        await this.cartIcon.click()
        await this.proceedToCheckout.click()
    }

}

module.exports={LandingPage}