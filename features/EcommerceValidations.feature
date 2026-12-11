Feature: Ecommerce validations2
    @Validation
    Scenario Outline: Placing the Order
        Given Login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username | password          |
            | rahul    | Learning@830$3mK2 |
            | hello    | Learning@830$3mK2 |