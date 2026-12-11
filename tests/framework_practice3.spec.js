const {test,request,expect}=require('@playwright/test')
const loginPayload={userEmail:"omkar_haha@gmail.com",userPassword:"Test@123"}

test('api test1', async ()=>{

    const apiContext=await request.newContext()
    const loginResponse=await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:loginPayload
        }
    )
    const JsonResp=await loginResponse.json()
    console.log(JsonResp.token)
    expect(loginResponse.ok()).toBeTruthy()
})