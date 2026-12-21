Feature: Ecommerce2 Validations


   @Validation
  Scenario Outline: Placing the order
    Given Login to the Ecommerce different application with "<username>" and "<password>"
    When verify Error message is displayed
    
    Examples:
        |username | password | 
        | satyampawar71@gmail.com  | Satyam@1109  | 
        | hellowold@gmail.com  | Satyam@1109  | 