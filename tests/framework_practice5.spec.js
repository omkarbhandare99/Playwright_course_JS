const {test,expect,request}=require('@playwright/test')
const loginPayload = {userEmail:"omkar_haha@gmail.com",userPassword:"Test@123"}
const orderPayload={orders:[{"country":"Cuba","productOrderedId":"6960eac0c941646b7a8b3e68"}]}
const fakeResponse={data:[],message:"No Orders"}
const {ApiUtils}=require('../utils/ApiUtils')


test.beforeAll( async ()=>{
    
    const apicontext= await request.newContext()
    const apiUtils=new ApiUtils(apicontext,loginPayload)
    response=await apiUtils.createOrder(orderPayload)

    
})
let response

test('intercept_response',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('https://rahulshettyacademy.com/client')
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator('#userEmail').fill('omkar_haha@gmail.com')
    await page.locator("input[type='password']").fill('Test@123')
    await page.locator('#login').click()
    await page.locator('div.card-body b').first().waitFor();
    let body=JSON.stringify(fakeResponse)
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route=>{

            const response=await page.request.fetch(route.request())
            route.fulfill(
            {
                response,
                body

            })

        }
    )
    await page.locator("[routerlink*='myorders']").click()
})