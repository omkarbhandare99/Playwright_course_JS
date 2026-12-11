Feature: Ecommerce validations
    @Regression
    Scenario: Placing the Order
        Given Login to Ecommerce application with "omkar_haha@gmail.com" and "Test@123"
        When Add "ZARA COAT 3" to cart
        Then Verify "ZARA COAT 3" is displayed in the Cart
        When Enter details "4542 9931 9292 2293","02","25","123","Omkar","rahulshettyacademy" and place the order
        Then Verify order is present in order history


    @Validation
    Scenario Outline: Placing the Order
        Given Login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username | password          |
            | rahul    | Learning@830$3mK2 |
            | hello    | Learning@830$3mK2 |