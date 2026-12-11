const {test,expect}=require('@playwright/test')

test('dropdown practice', async ({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    const documentLink=page.locator('[href*="documents-request"]')
    await expect(documentLink).toHaveAttribute('class','blinkingText')
    await page.locator('#username').fill('rahulshettyacademy')
    await page.locator('#password').fill('Learning@830$3mK2')
    await page.locator('span.checkmark').last().click()
    expect(await page.locator('span.checkmark').last()).toBeChecked();
    console.log(await page.locator('span.checkmark').last().isChecked())
    await page.locator('#okayBtn').click()
    const dropdown= page.locator('select.form-control')
    await dropdown.selectOption('consult')
    await page.locator('#terms').click()
    expect(await page.locator('#terms')).toBeChecked()
    await page.locator('#terms').uncheck()
    expect(await page.locator('#terms').isChecked()).toBeFalsy()
    

})