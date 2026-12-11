const { expect,test } = require("@playwright/test");

test('Experiment_file', async ({page})=>{
    await page.locator('#confirmbtn').click()
    page.on('dialog',dialog=>dialog.dismiss())

})