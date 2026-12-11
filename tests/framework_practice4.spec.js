const {test,expect,request}=require('@playwright/test')

test('intecept request_4',async ({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator('#userEmail').fill('omkar_haha@gmail.com')
    await page.locator("input[type='password']").fill('Test@123')
    await page.locator('#login').click()
    await page.locator('div.card-body b').first().waitFor();
    await page.locator("[routerlink*='myorders']").click()
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*',
        async route=>route.continue({url:'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a2e2bd617ee3e78badaf07b'})
    )
    await page.locator('button:has-text("View")').first().click()
    await expect(page.locator("[class='blink_me']")).toHaveText('You are not authorize to view this order')
})