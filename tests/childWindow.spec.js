const {test,expect}=require('@playwright/test')


test('child window demo', async ({browser})=>{

    const context=await browser.newContext()
    const page =await context.newPage()
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const [newPage]=await Promise.all([
        context.waitForEvent('page'),
        page.locator("[href*='documents-request']").click()
    ])
    const text=await newPage.locator('p.red').textContent()
    const array=text.split('@')
    const actualValue=array[1].split('.')[0]
    await page.locator('#username').fill(actualValue)
    console.log(await page.locator('#username').inputValue())

})









