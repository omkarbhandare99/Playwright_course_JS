class LoginPage{

    constructor(page){
        this.page=page
        this.userName=page.locator('#userEmail')
        this.passWord=page.locator("input[type='password']")
        this.signIn=page.locator('#login')
        this.allProducts=page.locator('div.card-body b')
    }

    async visitPage(page){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login')
    }

    async validLogin(userName,passWord){
        await this.userName.fill(userName)
        await this.passWord.fill(passWord)
        await this.signIn.click()
        await this.allProducts.first().waitFor();
    }


}
module.exports={LoginPage}
























