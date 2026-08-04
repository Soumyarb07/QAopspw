Feature: Eccommerce Application
Scenario: Placing the order
  Given a login to Ecommerce application with valid "string1" and "string2"
  When add "Zara coat 3" to the cart
  Then verify "Zara coat 3" displayed in the cart
  When enter valid details and place the order
  Then verify the order in the order history