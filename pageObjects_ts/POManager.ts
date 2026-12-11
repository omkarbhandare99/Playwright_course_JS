import {Page} from '@playwright/test'
import {LoginPage} from './loginPge'
import {dashBoardPage} from './dashboardPage'
import {MyCartPage} from './myCartPage'
import {checkOutPage} from './checkOutPage'
import {ThankYouPage} from './thankYouPage'
import {YourOrdersPage} from './yourOrdersPage'
import {OrderSummaryPage} from './orderSummaryPage'

export class POManager{
    page:Page;
    loginpage:LoginPage;
    dashboardPage:dashBoardPage;
    myCartPage:MyCartPage;
    checkoutpage:checkOutPage
    thankyoupage:ThankYouPage
    yourorderspage:YourOrdersPage
    ordersummarypage:OrderSummaryPage
    constructor(page:Page){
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
