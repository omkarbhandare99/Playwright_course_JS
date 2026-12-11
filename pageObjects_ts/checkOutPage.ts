import {expect,Page,Locator} from '@playwright/test'
export class checkOutPage{
    cardNum:Locator;
    cardMonth:Locator;
    cardDay:Locator
    cVV:Locator
    cardName:Locator
    enterCupon:Locator
    // applyCuponBtn:Locator
    // appliedMsg:Locator
    countryInitials:Locator
    countryOptions:Locator
    countryBtns:Locator
    userEmail:Locator
    placeOrder:Locator
    
    constructor(page:Page){
        this.cardNum=page.locator("[value*='4542']")
        this.cardMonth=page.locator('select.input.ddl').first()
        this.cardDay=page.locator('select.input.ddl').last()
        this.cVV=page.locator("input.input.txt").nth(1)
        this.cardName=page.locator("input.input.txt").nth(2)
        this.enterCupon=page.locator("[name='coupon']")
        // this.applyCuponBtn=page.locator("[type='submit']")
        // this.appliedMsg=page.locator('p.ng-star-inserted')
        this.countryInitials=page.locator("[placeholder='Select Country']")
        this.countryOptions=page.locator('section.ta-results')
        this.countryBtns=page.locator("[type='button']")
        this.userEmail=page.locator(".user__name  [type='text']").first()
        this.placeOrder=page.locator('a.action__submit')
    }

    async editPersonalInfoandApplyCardDiscount(cardNum:any,cardMonth:any,cardDay:any,CVV:any,cardName:string,cuponCode:any){
        await this.cardNum.fill(cardNum)
        await this.cardMonth.selectOption(cardMonth)
        await this.cardDay.selectOption(cardDay)
        await this.cVV.fill(CVV)
        await this.cardName.fill(cardName)
        await this.enterCupon.fill(cuponCode)
        // await this.applyCuponBtn.click()
        // expect(await this.appliedMsg).toHaveText('* Coupon Applied')
    }

    async shippingInfoandPlaceOrder(initials:string,userName:string){
        this.countryInitials.pressSequentially(initials)
        await this.countryOptions.waitFor()
            const allOptionsCount=await this.countryBtns.count()
            for(let i=0;i<allOptionsCount;i++){
                const text=await this.countryBtns.nth(i).textContent()
                if(text===" India"){
                    await this.countryBtns.nth(i).click()
                    break
                }
            }
            await expect(this.userEmail).toHaveText(userName)
            await this.placeOrder.click()
    }

}
