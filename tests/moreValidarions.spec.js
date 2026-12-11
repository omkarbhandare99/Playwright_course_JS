const {expect,test}=require('@playwright/test')

test('more validations', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
    // go forward and backward operations
    // await page.goto('https://www.google.com/')
    // await page.goBack()
    // await page.goForward()
    // display validation
    await expect(page.locator('#displayed-text')).toBeVisible()
    await page.locator('#hide-textbox').click()
    await expect(page.locator('#displayed-text')).toBeHidden()
    // Handling popup
    await page.locator('#confirmbtn').click()
    page.on('dialog',dialog=>dialog.accept())
    // Mousehover operation
    await page.locator('#mousehover').hover()
    // Handling frames
    const framePage=page.frameLocator('#courses-iframe')
    await framePage.locator('li a[href*="lifetime"]:visible').click()
    const textCheck=await framePage.locator('div.text h2').textContent()
    const numberOfSubscribers=textCheck.split(' ')[1]
    console.log(numberOfSubscribers)
    
})