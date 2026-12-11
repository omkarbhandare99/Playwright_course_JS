const {test,expect,request}=require('@playwright/test')

const loginPayload = {userEmail:"omkar_haha@gmail.com",userPassword:"Test@123"}
const orderPayload={orders:[{"country":"Cuba","productOrderedId":"6960eac0c941646b7a8b3e68"}]}
let tokenValue;
let orderId;

test.beforeAll( async ()=>{
    // Login api
    const apicontext= await request.newContext()
    const loginResponse= await apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:loginPayload
        }
    )
    expect(loginResponse.ok()).toBeTruthy()
    const loginResponseJson=await loginResponse.json()
    tokenValue=loginResponseJson.token

    const createOrderResponse=await apicontext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
        {
            data:orderPayload,
            headers:{
                'Authorization':tokenValue,
                'Content-Type':"application/json"
            }
        })
    const createOrderJsonResponse=await createOrderResponse.json()
    console.log(createOrderJsonResponse)
    orderId= createOrderJsonResponse.orders[0]
    console.log(orderId)
})

test('Place the order', async ({page})=>{
    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },tokenValue)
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
        if(orderId.includes(allOrders)){
            await allRows.nth(i).locator('button').first().click()
            break
        }
    }
    const summeryPageOrderID=await page.locator('div.col-text').textContent()
    expect(orderId.includes(summeryPageOrderID)).toBeTruthy()
})




















