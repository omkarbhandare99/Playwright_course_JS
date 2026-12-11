const {LandingPage}=require('./LandingPage')
const {OrderSummaryPage}=require('./OrderSummaryPage')
const {CustomerDetails}=require('./coustomerDetails')

class ObjectManger{

    constructor(page){
        this.page=page
        this.landingPage=new LandingPage(this.page)
        this.orderSummaryPage= new OrderSummaryPage(this.page)
        this.customerDetails=new CustomerDetails(this.page)
    }

}

module.exports={ObjectManger}


