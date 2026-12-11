const {test,expect} = require('@playwright/test')

test('first test', async ({page})=>{
    const username=page.locator('input#username')
    const signIn=page.locator("[type='submit']")
    const cardTitles=page.locator('.card-body a')
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    await username.fill('rahul')
    await page.locator('[name="password"]').fill('Learning@830$3mK2')
    await signIn.click()
    console.log(await page.locator("[style*='block']").textContent())
    await expect(page.locator("[style*='block']")).toContainText('Incorrect')
    // type - depricated now in playwright hence we use fill method
    await username.fill('')
    await username.fill('rahulshettyacademy')
    await signIn.click()
    // console.log(await cardTitles.first().textContent())
    // console.log(await cardTitles.nth(0).textContent())
    const allCardTitles=await cardTitles.allTextContents()
    console.log(allCardTitles)

})