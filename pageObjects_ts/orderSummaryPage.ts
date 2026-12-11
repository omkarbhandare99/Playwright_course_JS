import {expect,Page, Locator} from '@playwright/test'
export class OrderSummaryPage{
    confirmationId:Locator
    constructor(page:Page){
        this.confirmationId=page.locator('div.col-text')
    }

    async confirmId(orderId:string){
        let summeryPageOrderID:any;
        summeryPageOrderID=await this.confirmationId.textContent()
        await expect(orderId.includes(summeryPageOrderID)).toBeTruthy()
    }
}
