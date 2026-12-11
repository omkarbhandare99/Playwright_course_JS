class YourOrdersPage{
    constructor(page){
        this.orderTable=page.locator("tbody tr")
    }

    async findOrderClickView(orderId){
        const allRows= await this.orderTable
        for(let i=0;i<await allRows.count();i++){
        const allOrders=await allRows.nth(i).locator('th').textContent()
        if(orderId.includes(allOrders)){
            await allRows.nth(i).locator('button').first().click()
            break
        }
    }
    }
}
module.exports={YourOrdersPage}