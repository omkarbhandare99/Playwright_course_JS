const {test, expect}=require('@playwright/test')

test('UI Validation visual testing', async ({page})=>{
    // await page.goto('https://www.flightaware.com/resources/airport/KATL')
    await page.goto('https://www.wikipedia.org/')
    expect(await page.screenshot()).toMatchSnapshot('landing.png')
})