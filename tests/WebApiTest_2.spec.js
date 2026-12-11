const {test,expect}=require('@playwright/test')
let webContext;
let email;

test.beforeAll(async ({browser})=>{

    const context=await browser.newContext()
    const page=await context.newPage()

    email='omkar_haha@gmail.com'
    await page.goto('https://rahulshettyacademy.com/client')
    await page.locator('#userEmail').fill(email)
    await page.locator("input[type='password']").fill('Test@123')
    await page.locator('#login').click()
    await page.locator('div.card-body b').first().waitFor();
    await context.storageState({path:'state.json'})
    webContext=await browser.newContext({storageState:'state.json'})
})

test('add to cart', async ()=>{
    const page=await webContext.newPage()
    await page.goto('https://rahulshettyacademy.com/client')
    const products= await page.locator('div.card-body')
    const productName='ZARA COAT 3'
    const AllProductNames= await page.locator('div.card-body b').allTextContents()
    console.log(AllProductNames)
    const totalProductsDisplayed=await products.count()
    for(let i=0;i<totalProductsDisplayed;i++){
        if(await products.nth(i).locator('b').textContent()===productName){
            await products.nth(i).locator('text= Add To Cart').click()
            break;
        }
    }

    await page.locator("[routerlink*='cart']").click()
    await page.locator('div li').first().waitFor()
    const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()
    await page.locator('text=Checkout').click()
    await page.locator("[value*='4542']").fill('4242 4242 4242 4242')
    await page.locator('select.input.ddl').first().selectOption('02')
    await page.locator('select.input.ddl').last().selectOption('29')
    await page.locator("input.input.txt").nth(1).fill('989')
    await page.locator("input.input.txt").nth(2).fill('Omkar')
    await page.locator("[name='coupon']").fill('rahulshettyacademy')
    // await page.locator("[type='submit']").click()
    // expect(await page.locator('p.ng-star-inserted')).toHaveText('* Coupon Applied')
    await page.locator("[placeholder='Select Country']").pressSequentially('ind')
    await page.locator('section.ta-results').waitFor()
    const allOptionsCount=await page.locator("[type='button']").count()
    for(let i=0;i<allOptionsCount;i++){
        const text=await page.locator("[type='button']").nth(i).textContent()
        if(text===" India"){
            await page.locator("[type='button']").nth(i).click()
            break
        }
    }
    await expect(page.locator(".user__name  [type='text']").first()).toHaveText(email)
    await page.locator('a.action__submit').click()
    await expect(page.locator('h1.hero-primary')).toHaveText(' Thankyou for the order. ')
    const orderId=await page.locator("label.ng-star-inserted").textContent()
    console.log(orderId)
    await page.locator("button[routerlink*='myorders']").click()
    await page.locator('tbody').waitFor()
    const allRows= await page.locator("tbody tr")
    for(let i=0;i<await allRows.count();i++){
        const allOrders=await allRows.nth(i).locator('th').textContent()
        if(orderId.includes(allOrders)){
            await allRows.nth(i).locator('button').first().click()
            break
        }
    }
    const summeryPageOrderID=await page.locator('div.col-text').textContent()
    expect(orderId.includes(summeryPageOrderID)).toBeTruthy()

})
test('second test', async ()=>{
    const page=await webContext.newPage()
    await page.goto('https://rahulshettyacademy.com/client')
    const products= await page.locator('div.card-body')
    const productName='ZARA COAT 3'
    const AllProductNames= await page.locator('div.card-body b').allTextContents()
    console.log(AllProductNames)
})




















