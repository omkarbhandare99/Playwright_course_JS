import {Page,Locator} from '@playwright/test'
export class dashBoardPage{
    products:Locator
    allProducts:Locator
    addToCart:Locator
    orderTable:Locator
    constructor(page:Page){
        this.products= page.locator('div.card-body')
        this.allProducts=page.locator('div.card-body b')
        this.addToCart=page.locator("[routerlink*='cart']")
        this.orderTable=page.locator('div li').first()
    }

    async searchProductAddtoCart(productName:string){
        const AllProductNames= await this.allProducts.allTextContents()
        console.log(AllProductNames)
        const totalProductsDisplayed=await this.products.count()
        for(let i=0;i<totalProductsDisplayed;i++){
            if(await this.products.nth(i).locator('b').textContent()===productName){
                await this.products.nth(i).locator('text= Add To Cart').click()
                break;
            }
        }
    }

    async navigateToCart(){
        await this.addToCart.click()
        await this.orderTable.waitFor()
    }
}

