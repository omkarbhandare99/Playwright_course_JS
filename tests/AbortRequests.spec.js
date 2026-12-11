const { expect, test } = require("@playwright/test");

test('abort network calls', async ({page})=>{
    // page.route('**/*.css',route=>route.abort()) // to block .css calls
    // page.route('**/*.{jpg,jpeg,png}',route =>route.abort()) // to block images on page
    page.on('request',request=>console.log(request.url()))
    page.on('response',response=> console.log(response.url(),response.status()))
    const username=page.locator('input#username')
    const signIn=page.locator("[type='submit']")
    const cardTitles=page.locator('.card-body a')
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    await username.fill('rahulshettyacademy')
    await page.locator('[name="password"]').fill('Learning@830$3mK2')
    await signIn.click()

})