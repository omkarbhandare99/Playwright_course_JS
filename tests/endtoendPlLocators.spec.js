const {test,expect}=require('@playwright/test')

test('add to cart', async ({page})=>{
    const products= await page.locator('div.card-body')
    const productName='ZARA COAT 3'
    const email='omkar_haha@gmail.com'
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    await page.getByPlaceholder('email@example.com').fill(email)
    await page.getByPlaceholder('enter your passsword').fill('Test@123')
    await page.getByRole('button',{name:'Login'}).click()
    await page.locator('div.card-body b').first().waitFor();
    await page.locator('div.card-body').filter({hasText:'ZARA COAT 3'}).getByRole('button',{name:'Add To Cart'}).click()
    await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click()
    await page.locator('div li').first().waitFor()
    await expect(page.getByText('ZARA COAT 3')).toBeVisible()
    await page.getByRole('button',{name:'Checkout'}).click()
    await page.locator("[value*='4542']").fill('4242 4242 4242 4242')
    await page.locator('select.input.ddl').first().selectOption('02')
    await page.locator('select.input.ddl').last().selectOption('29')
    await page.locator("input.input.txt").nth(1).fill('989')
    await page.locator("input.input.txt").nth(2).fill('Omkar')
    // await page.locator("[name='coupon']").fill('rahulshettyacademy')
    // await page.getByRole('button',{name:'Apply Coupon'}).click()
    // await page.locator("[type='submit']").click()
    // expect(await page.locator('p.ng-star-inserted')).toHaveText('* Coupon Applied')
    await page.getByPlaceholder('Select Country').pressSequentially('ind')
    await page.locator('section.ta-results').waitFor()
    await page.getByRole('button',{name:'India'}).nth(1).click()
    await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email)
    await page.getByText('Place Order').click()
    await expect(page.getByText('Thankyou for the order.')).toBeVisible()
})




















