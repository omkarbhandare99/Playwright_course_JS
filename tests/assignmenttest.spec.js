const {test, expect} = require('@playwright/test')

test('assignment test', async ({page})=>{
    const useremail=page.locator("[type='email']")
    const userpass=page.locator('#userPassword')
    const confirmpass = page.locator('input#confirmPassword')
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.locator('.login-wrapper-footer-text').first().click()
    await page.locator('#firstName').fill('Omkar')
    await page.locator("[type='lastname']").fill('Bhandare')
    await useremail.fill(`omkar${randomNum}_bhandare@gmail.com`)
    await page.locator("#userMobile").fill('7722119122')
    await userpass.fill('Test@123')
    await confirmpass.fill('Test@123')
    await page.locator("[type='checkbox']").click()
    await page.locator("[value='Register']").click()
    console.log(await page.locator("[class='headcolor']").textContent())
    await expect(page.locator("div.login-wrapper h1")).toContainText('Successfully')
    await page.locator('div.login-wrapper button').click()
    await useremail.fill('omkar_bhandare@gmail.com')
    await userpass.fill('Omkar@123')
    await page.locator('#login').click()
    // await page.waitForLoadState('networkidle')
    await page.locator('div.card-body b').first().waitFor();
    const allCardTitles=await page.locator('div.card-body b').allTextContents()
    console.log(allCardTitles)



})