const { expect,test } = require("@playwright/test");

test('Playwright special locators', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/angularpractice/')
    await page.getByLabel('Check me out if you Love IceCreams!').click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption('Female')
    await page.getByPlaceholder('Password').fill('Test@123')
    await page.getByRole('button',{name:'submit'}).click()
    await page.getByText('The Form has been submitted successfully!.').isVisible()

    // 5 seconds default timeout for expect assertions -- {timeout:10000} step level
    await expect(page.getByText('The Form has been submitted successfully!.')).toBeVisible({timeout:10000})

    await page.getByRole('link',{name:"Shop"}).click()
    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click()

    // locator(css)

    // await page.pause()
})

test('test level timeout', async ({page})=>{

    test.setTimeout(60000)
    const slowExpect=expect.configure({timeout:9000})
    page.setDefaultTimeout(90000)
    await page.goto('https://rahulshettyacademy.com/angularpractice/')
    await page.getByLabel('Check me out if you Love IceCreams!').click()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption('Female')
    await page.getByPlaceholder('Password').fill('Test@123')
    await page.getByRole('button',{name:'submit'}).click()
    await page.getByText('The Form has been submitted successfully!.').isVisible()

    // Use of test lelvel timeout
    await slowExpect(page.getByText('The Form has been submitted successfully!.')).toBeVisible({timeout:10000})

    await page.getByRole('link',{name:"Shop"}).click({timeout:5000})
    await slowExpect(page.locator('h1.my-4')).toHaveText('Shop Name')
    await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click()

    // locator(css)

    // await page.pause()
})