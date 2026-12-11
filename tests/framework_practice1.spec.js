const {test,expect}=require('@playwright/test')

test('test framework_1',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')
    await page.getByPlaceholder('Search for Vegetables and Fruits').fill('ca')
    const all_products=await page.locator('div.product:visible')
    let allProdCount=await all_products.count()
    for(let i=0;i<allProdCount;i++){
        const product=await all_products.nth(i).locator('h4.product-name').textContent()
        if(product.includes('Cashews')){
            await all_products.nth(i).locator("button:has-text('ADD TO CART')").click()
            break
        }
    }
    await page.locator('a.cart-icon').click()
    await page.getByText('PROCEED TO CHECKOUT').click()
    await page.getByPlaceholder('Enter promo code').fill('rahulshettyacademy')
    await page.getByRole('button',{name:'Apply'}).click()
    await page.getByRole('button',{name:'Place Order'}).click()
    await page.locator('select').selectOption('India')
    await page.locator('[type="checkbox"]').click()
    await page.getByRole('button',{name:'Proceed'}).click()

    await page.pause()
})