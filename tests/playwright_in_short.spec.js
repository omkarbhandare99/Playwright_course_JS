const { expect,test } = require("@playwright/test");

test('Playwright in short', async ({browser})=>{
    // const context=await browser.newContext()
    // const page=await context.newPage()
    // await page.goto('url')
    // await page.locator("loc").click()
    // await page.locator("loc").fill('ziia')
    // await page.locator("loc").textContent() // you can log or use it
    // await page.locator("loc").allTextContents()

    // Assertions
    // await expect(page.locator("div.login-wrapper h1")).toContainText('Successfully')
    // await expect(page.locator('h1.hero-primary')).toHaveText(' Thankyou for the order. ')
    // expect(orderId.includes(summeryPageOrderID)).toBeTruthy()

    // Waiting for Element to appear
    // await page.waitForLoadState('networkidle') // waits for all api calls to get completed
    // await page.locator('div.card-body b').first().waitFor(); // wait for element to appear used in navigation
    // and common purposes for waiting for element to appear

    // To check attribute
    // const documentLink=page.locator('[href*="documents-request"]')
    // await expect(documentLink).toHaveAttribute('class','blinkingText')

    // Handling Checkboxes
    // await page.locator('#terms').click()
    // expect(await page.locator('#terms')).toBeChecked()
    // await page.locator('#terms').uncheck()
    // expect(await page.locator('#terms').isChecked()).toBeFalsy()

    // Handling Radio buttons
    // await page.locator('span.checkmark').last().click()
    // expect(await page.locator('span.checkmark').last()).toBeChecked();

    // Handling Dropdowns
    // const dropdown= page.locator('select.form-control')
    // await dropdown.selectOption('consult')

    // Handling child windows
    // const [newPage]=await Promise.all([
    //     context.waitForEvent('page'),
    //     page.locator("[href*='documents-request']").click()
    // ])
    // const text=await newPage.locator('p.red').textContent()

    // For Loop -
    // const totalProductsDisplayed=await products.count()
    // for(let i=0;i<totalProductsDisplayed;i++){
    //     if(await products.nth(i).locator('b').textContent()===productName){
    //         await products.nth(i).locator('text= Add To Cart').click()
    //         break;
    //     }
    // }

    // Playwright Specific Locators -
    // await page.getByLabel("Gender").selectOption('Female') // .click() or .check()
    // await page.getByPlaceholder('Password').fill('Test@123')
    // await page.getByRole('button',{name:'submit'}).click()
    // await page.getByText('The Form has been submitted successfully!.').isVisible()

    // await page.locator('app-card').filter({hasText:'Nokia Edge'}).getByRole('button').click()
    // await page.locator('div.card-body').filter({hasText:'ZARA COAT 3'}).getByRole('button',{name:'Add To Cart'}).click() // btn tag in html
    // await page.getByRole('listitem').getByRole('button',{name:'Cart'}).click() // li tag in html

    // Timeouts In Playwright -
    // Step Level, Test Level, Page level, Global level
    // await page.getByRole('link',{name:"Shop"}).click({timeout:5000}) // Step level
    // test.setTimeout(60000) // Test level
    // page.setDefaultTimeout(90000) // Page level
    // const slowExpect=expect.configure({timeout:9000}) // Test level assertion timeout
    // await slowExpect(page.getByText('The Form has been submitted successfully!.')).toBeVisible()

    // go forward and backward operations
    // await page.goto('https://www.google.com/')
    // await page.goBack()
    // await page.goForward()

    // display validation
    // await expect(page.locator('#displayed-text')).toBeVisible()
    // await page.locator('#hide-textbox').click()
    // await expect(page.locator('#displayed-text')).toBeHidden()

    // Handling popup
    // await page.locator('#confirmbtn').click()
    // page.on('dialog',dialog=>dialog.accept())

    // Mousehover operation
    // await page.locator('#mousehover').hover()

    // Handling frames
    // const framePage=page.frameLocator('#courses-iframe')
    // await framePage.locator('li a[href*="lifetime"]:visible').click()

    // Sending API Requests
    // const {test,expect,request}=require('@playwright/test')
    // const apicontext= await request.newContext()
    // const loginResponse= await apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
    //     {
    //         data:loginPayload
    //     }
    // )
    // expect(loginResponse.ok()).toBeTruthy()
    // const loginResponseJson=await loginResponse.json()
    // tokenValue=loginResponseJson.token

    
    // const createOrderResponse=await apicontext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
    //     {
    //         data:orderPayload,
    //         headers:{
    //             'Authorization':tokenValue,
    //             'Content-Type':"application/json"
    //         }
    //     })
    // const createOrderJsonResponse=await createOrderResponse.json()
    // console.log(createOrderJsonResponse)
    // orderId= createOrderJsonResponse.orders[0]
    // console.log(orderId)
    // await page.goto('https://rahulshettyacademy.com/client') => Once you hit the url and login and order automatically got created

    // Automatically Loging in using local-storage
    // const context=await browser.newContext()
    // const page=await context.newPage()
    // email='omkar_haha@gmail.com'
    // await page.goto('https://rahulshettyacademy.com/client')
    // await page.locator('#userEmail').fill(email)
    // await page.locator("input[type='password']").fill('Test@123')
    // await page.locator('#login').click()
    // await page.locator('div.card-body b').first().waitFor();
    // await context.storageState({path:'state.json'})
    // webContext=await browser.newContext({storageState:'state.json'})
    // const page=await webContext.newPage()
    // await page.goto('https://rahulshettyacademy.com/client')

    // Intercepting a request -
    // await page.locator("[routerlink*='myorders']").click()
    // await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    //     async route=>route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a2e2bd617ee3e78badaf07b"})
    // )
    // await page.locator('button:has-text("View")').first().click()
    // await expect(page.locator("[class='blink_me']")).toHaveText('You are not authorize to view this order')

    // let fakeResponse= JSON.stringify(fakeResponse)
    // await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
    //         async route=>{
    //         const response=await page.request.fetch(route.request())
    //         route.fulfill(
    //             {
    //                 response,
    //                 fakeResponse
    //             }
    //         )
    //         // Intercepting response - API Response - { playwright Fakeresponse } - browser - render data based on response
    //     })


    // Capturing screenshots -
    // await page.screenshot({path:'screenshot.png'})

    // Upload file scenario in playwright -
    // await page.locator('#fileinput').click()
    // await page.locator('#fileinput').setInputFiles('/Users/omkarbhandare/Downloads/download.xlsx')

    // Download file scenario
    // const downoadPromise=await page.waitForEvent('download')
    // await page.locator('loc').click()
    // const download=await downoadPromise
    // download.saveAs('./Path')

    // UI / visual testing -
    // await page.goto('https://www.wikipedia.org/')
    // expect(await page.screenshot()).toMatchSnapshot('landing.png')

    // Reading and writing in Excel -
    // const ExcelJs=require('exceljs')

    // async function writeExcel(searchText,replacedText,filePath){
    //     const workbook=new ExcelJs.Workbook()
    //     await workbook.xlsx.readFile(filePath)
    //     const worksheet=workbook.getWorksheet('Sheet1')
    //     const output=await readExcel(worksheet,searchText)
    //     const cell=worksheet.getCell(output.row,output.col)
    //     cell.value=replacedText
    //     await workbook.xlsx.writeFile(filePath)

    // }

    // async function readExcel(worksheet,searchText){
    //     const output={row:-1,col:-1}
    //     worksheet.eachRow((row,rowNumber)=>{
    //     row.eachCell((cell,colNumber)=>{
    //         if(cell.value===searchText){
    //             output.row=rowNumber
    //             output.col=colNumber
    //         }
    //     })
    // })
    // return output
    // }

    // writeExcel('Mango','rabbit','/Users/omkarbhandare/Downloads/download.xlsx')

    
    // Running tests in parllel mode -
    // test.describe.configure({mode:'parallel'})
    // test.describe.configure({mode:'serial'})
    
    // Aborting requests - 
    // page.route('**/*.css',route=>route.abort()) // to block .css calls
    // page.route('**/*.{jpg,jpeg,png}',route =>route.abort()) // to block images on page
    // To print request and response url -
    // page.on('request',request=>console.log(request.url()))
    // page.on('response',response=> console.log(response.url(),response.status()))



})

test('auau',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('url')
    await page.locator('jsjs').fill('jajk')
    await page.loc('ssjajsZ')
})






























