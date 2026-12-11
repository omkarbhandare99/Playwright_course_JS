import {Page,Locator} from '@playwright/test'
export class YourOrdersPage{
    orderTable:Locator
    constructor(page:Page){
        this.orderTable=page.locator("tbody tr")
    }

    async findOrderClickView(orderId:string){
        const allRows= await this.orderTable
        let allOrders:any;
        for(let i=0;i<await allRows.count();i++){
        allOrders=await allRows.nth(i).locator('th').textContent()
        if(orderId.includes(allOrders)){
            await allRows.nth(i).locator('button').first().click()
            break
        }
    }
    }
}
