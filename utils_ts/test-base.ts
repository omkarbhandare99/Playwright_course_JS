import {test as baseTest} from '@playwright/test'
interface testDataForOrder{
    productName: string;
    userName: string;
    passWord: string;
    cardNum: string;
    cardMonth: string;
    cardDay: string;
    cardCvv: string;
    cardName: string;
    cuponCode: string;
}

export const customtest=baseTest.extend<{testDataForOrder:testDataForOrder}>({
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
























