const {test,expect,request}=require('@playwright/test')
const {ApiUtils}=require('../utils/ApiUtils')

const loginPayload = {userEmail:"omkar_haha@gmail.com",userPassword:"Test@123"}
const orderPayload={orders:[{"country":"Cuba","productOrderedId":"6960eac0c941646b7a8b3e68"}]}
let response;

test.beforeAll( async ()=>{
    
    const apicontext= await request.newContext()
    const apiUtils=new ApiUtils(apicontext,loginPayload)
    response=await apiUtils.createOrder(orderPayload)

    
})

test('Place the order', async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },response.token)
    const products= await page.locator('div.card-body')
    const productName='ZARA COAT 3'
    const email='omkar_haha@gmail.com'
    await page.goto('https://rahulshettyacademy.com/client')
    await page.locator('div.card-body b').first().waitFor();
    await page.locator("button[routerlink*='myorders']").click()
    await page.locator('tbody').waitFor()
    const allRows= await page.locator("tbody tr")
    for(let i=0;i<await allRows.count();i++){
        const allOrders=await allRows.nth(i).locator('th').textContent()
        if(response.orderId.includes(allOrders)){
            await allRows.nth(i).locator('button').first().click()
            break
        }
    }
    const summeryPageOrderID=await page.locator('div.col-text').textContent()
    expect(response.orderId.includes(summeryPageOrderID)).toBeTruthy()
})




















