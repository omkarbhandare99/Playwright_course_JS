const {test,expect,request}=require('@playwright/test')
const {ApiUtils}=require('../utils/ApiUtils')
const { json } = require('node:stream/consumers')

const loginPayload = {userEmail:"omkar_haha@gmail.com",userPassword:"Test@123"}
const orderPayload={orders:[{"country":"Cuba","productOrderedId":"6960eac0c941646b7a8b3e68"}]}
const fakeResponse={data:[],message:"No Orders"}
let response;

test.beforeAll( async ()=>{
    
    const apicontext= await request.newContext()
    const apiUtils=new ApiUtils(apicontext,loginPayload)
    response=await apiUtils.createOrder(orderPayload)

    
})

test('Intercept Response', async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value);
    },response.token)
    const products= await page.locator('div.card-body')
    const productName='ZARA COAT 3'
    const email='omkar_haha@gmail.com'
    await page.goto('https://rahulshettyacademy.com/client')
    
    let body= JSON.stringify(fakeResponse)
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route=>{
        const response=await page.request.fetch(route.request())
        route.fulfill(
            {
                response,
                body
            }
        )
        // Intercepting response - API Response - { playwright Fakeresponse } - browser - render data based on response
    })
    await page.locator("button[routerlink*='myorders']").click()
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*')
    console.log(await page.locator('div.mt-4').textContent())
})




















