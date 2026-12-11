const {test, expect}=require('@playwright/test');

// test.describe.configure({mode:'parallel'})
// test.describe.configure({mode:'serial'})

test('@Web Page playwright test',async ({page})=>{

    await page.goto('https://www.google.com/')
    console.log(await page.title())
    await expect(page).toHaveTitle('Googleaa')

});

test('@Web Browser context playwright test',async ({browser})=>{

    //chrome - plugins / cookies
    const context= await browser.newContext();
    const page= await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
    console.log(await page.title())

});












