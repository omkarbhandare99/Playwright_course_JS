class ApiUtils{

    constructor(apicontext,loginPayload,orderPayload){
        this.apicontext=apicontext
        this.loginPayload=loginPayload
    }

    async getToken(){
    // Login api
    const loginResponse= await this.apicontext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data:this.loginPayload
        }
    )
    const loginResponseJson=await loginResponse.json()
    const token=loginResponseJson.token
    return token;
    }

    async createOrder(orderPayload){
        let response={};
        response.token=await this.getToken()
        const createOrderResponse=await this.apicontext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
                {
                    data:orderPayload,
                    headers:{
                        'Authorization':response.token,
                        'Content-Type':"application/json"
                    }
                })
            const createOrderJsonResponse=await createOrderResponse.json()
            console.log(createOrderJsonResponse)
            const orderId= createOrderJsonResponse.orders[0]
            response.orderId=orderId
        return response;
    }
}
module.exports={ApiUtils}

