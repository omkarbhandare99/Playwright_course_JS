const ExcelJs=require('exceljs')
const {expect, test}=require('@playwright/test')

async function writeExcel(searchText,replacedText,change,filePath){
    const workbook=new ExcelJs.Workbook()
    await workbook.xlsx.readFile(filePath)
    const worksheet=workbook.getWorksheet('Sheet1')
    const output=await readExcel(worksheet,searchText)
    const cell=worksheet.getCell(output.row,output.col+change.colChange)
    cell.value=replacedText
    await workbook.xlsx.writeFile(filePath)

}

async function readExcel(worksheet,searchText){
    const output={row:-1,col:-1}
    worksheet.eachRow((row,rowNumber)=>{
    row.eachCell((cell,colNumber)=>{
        if(cell.value===searchText){
            output.row=rowNumber
            output.col=colNumber
        }
    })
})
return output
}

// writeExcel('Apple',350,{rowChange:0,colChange:2},'/Users/omkarbhandare/Downloads/download.xlsx')

test('Download and write', async ({page})=>{
    const textSearch='Mango'
    const updateValue='350'
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')
    const downloadPromise=page.waitForEvent('download')
    await page.getByRole('button',{name:'Download'}).click()
    const download=await downloadPromise;
    await download.saveAs('/Users/omkarbhandare/Downloads/download.xlsx');
    await writeExcel(textSearch,updateValue,{rowChange:0,colChange:2},'/Users/omkarbhandare/Downloads/download.xlsx')
    await page.locator('#fileinput').click()
    await page.locator('#fileinput').setInputFiles('/Users/omkarbhandare/Downloads/download.xlsx')
    const textLocator=page.getByText(textSearch)
    const desiredRow=await page.getByRole('row').filter({has:textLocator})
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue)



})

