import {LandingPage} from './LandingPage'
import {OrderSummaryPage} from './OrderSummaryPage'
import {CustomerDetails} from './coustomerDetails'
import {Page} from '@playwright/test'

export class ObjectManger{
    landingPage:LandingPage
    orderSummaryPage:OrderSummaryPage
    customerDetails:CustomerDetails
    page:Page
    constructor(page:Page){  
        this.page=page
        this.landingPage=new LandingPage(this.page)
        this.orderSummaryPage= new OrderSummaryPage(this.page)
        this.customerDetails=new CustomerDetails(this.page)
    }

    getLandingPage(){
        return this.landingPage
    }

    getorderSummaryPage(){
        return this.orderSummaryPage

    }

    getcustomerDetailsPage(){
        return this.customerDetails
    }

}

module.exports={ObjectManger}


