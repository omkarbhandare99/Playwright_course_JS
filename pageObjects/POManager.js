const {LoginPage}=require('./loginPge')
const {dashBoardPage}=require('./dashboardPage')
const {MyCartPage}=require('./myCartPage')
const {checkOutPage}=require('./checkOutPage')
const {ThankYouPage}=require('./thankYouPage')
const {YourOrdersPage}=require('./yourOrdersPage')
const {OrderSummaryPage}=require('./orderSummaryPage')

class POManager{

    constructor(page){
        this.page=page
        this.loginpage= new LoginPage(this.page)
        this.dashboardPage=new dashBoardPage(this.page)
        this.myCartPage=new MyCartPage(this.page)
        this.checkoutpage=new checkOutPage(this.page)
        this.thankyoupage=new ThankYouPage(this.page)
        this.yourorderspage=new YourOrdersPage(this.page)
        this.ordersummarypage=new OrderSummaryPage(this.page)
    }

    getLoginPage(){
        return this.loginpage
    }

    getdashBoardPage(){
        return this.dashboardPage
    }

    getMycartPage(){
        return this.myCartPage
    }

    getCheckoutPage(){
        return this.checkoutpage
    }

    getThankYouPage(){
        return this.thankyoupage
    }

    getYourOrdersPage(){
        return this.yourorderspage
    }

    getOrderSummaryPage(){
        return this.ordersummarypage
    }



}
module.exports={POManager}