let message1:string='hello omkar'
message1='bye'
console.log(message1)
let age1:number=24
let flag:boolean=true
let numbers:number[]=[1,2,3,4,5]
let fname:any='Ram'
fname=23
console.log(flag)
console.log(age1)
console.log(numbers)
console.log(fname)

function addTwo(a:number,b:number):number{
    return a+b
}

let user:{name:string,age:number,location:string}={name:'Omkar',age:23,location:'pune'}
user.location='satara'
console.log(user)
console.log(addTwo(3,4))


import { Page, Locator } from '@playwright/test';
class MyCartPage{
    page:Page;
    checkOut:Locator;
    constructor(page: any){
        this.page=page
        this.checkOut=page.locator('text=Checkout')
    }

}


