Feature: Ecommerce Validations

 // Background:
    //Given User is on the application login page
 @Regression
  Scenario: Placing the order
    Given Login to the Ecommerce application with "satyampawar71@gmail.com" and "Satyam@1109"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place the order and verify orderhistorypage
    
     @Validation
  Scenario Outline: Placing the order
    Given Login to the Ecommerce different application with "<username>" and "<password>"
    When verify Error message is displayed
    
    Examples:
        |username | password | 
        | satyampawar71@gmail.com  | Satyam@1109  | 
        | hellowold@gmail.com  | Satyam@1109  | 
#npx cucumber-js features/Ecommerce.feature --parallel 2 --format html:cucumber-report.html
#npx cucumber-js features/ErrorValidations.feature --tags "@Validation" 