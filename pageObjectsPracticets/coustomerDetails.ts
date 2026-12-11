import {Page,Locator} from '@playwright/test'
export class CustomerDetails{

    page:Page
    country:Locator
    check:Locator
    proceed:Locator

    constructor(page:Page){
        this.page=page
        this.country=page.locator('select')
        this.check=page.locator('[type="checkbox"]')
        this.proceed=page.getByRole('button',{name:'Proceed'})
    }

    async selectCountryAndProceed(){
        await this.country.selectOption('India')
        await this.check.click()
        await this.proceed.click()
    }
}

module.exports={CustomerDetails}