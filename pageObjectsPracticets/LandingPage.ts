import {Page,Locator} from '@playwright/test'
export class LandingPage{

    page:Page
    searchBar:Locator
    allProducts:Locator
    cartIcon:Locator
    proceedToCheckout:Locator

    constructor(page:Page){
        this.page=page
        this.searchBar=page.getByPlaceholder('Search for Vegetables and Fruits')
        this.allProducts=page.locator('div.product:visible')
        this.cartIcon=page.locator('a.cart-icon')
        this.proceedToCheckout=page.getByText('PROCEED TO CHECKOUT')
    }

    async navigateToWebsite(){
        await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')
    }
    
    async searchForProduct(searchText:string){
        await this.searchBar.fill(searchText)
    }

    async chooseDesiredProcuct(productName:string){
        const all_products=await this.allProducts
        let allProdCount=await all_products.count()
        for(let i=0;i<allProdCount;i++){
            let product:any;
            product=await all_products.nth(i).locator('h4.product-name').textContent()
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