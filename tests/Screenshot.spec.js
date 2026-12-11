const {expect,test}=require('@playwright/test')

test('more validations', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    await expect(page.locator('#displayed-text')).toBeVisible()
    await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'})
    await page.locator('#hide-textbox').click()
    await expect(page.locator('#displayed-text')).toBeHidden()
    await page.screenshot({path:'screenshot.png'})
    
})