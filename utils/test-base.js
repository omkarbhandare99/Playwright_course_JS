const base=require('@playwright/test')

exports.customtest=base.test.extend({
    testDataForOrder:{
    productName:"ZARA COAT 3",
    userName:"omkar_haha@gmail.com",
    passWord:"Test@123",
    cardNum:"4242 4242 4242 4242",
    cardMonth:"02",
    cardDay:"29",
    cardCvv:"989",
    cardName:"Omkar",
    cuponCode:"rahulshettyacademy"
}     
    
})
























