const ExcelJs=require('exceljs')

async function writeExcel(searchText,replacedText,filePath){
    const workbook=new ExcelJs.Workbook()
    await workbook.xlsx.readFile(filePath)
    const worksheet=workbook.getWorksheet('Sheet1')
    const output=await readExcel(worksheet,searchText)
    const cell=worksheet.getCell(output.row,output.col)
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

writeExcel('Mango','rabbit','/Users/omkarbhandare/Downloads/download.xlsx')

