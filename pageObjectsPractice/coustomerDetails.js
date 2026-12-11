class CustomerDetails{

    constructor(page){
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