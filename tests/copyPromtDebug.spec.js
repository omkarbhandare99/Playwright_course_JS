const {test,expect} = require('@playwright/test')

test('first test', async ({page})=>{
    const username=page.locator('input#username')
    const signIn=page.locator("[type='submit']")
    const cardTitles=page.locator('.card-body a')
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    await username.fill('rahulshettyacademy')
    await page.locator('[name="password"]').fill('Learning@830$3mK2')
    await signIn.click()

})