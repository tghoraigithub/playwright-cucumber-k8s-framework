Feature: SauceDemo E-Commerce Shopping

  Scenario: Successful login and adding product to cart
    Given I am on the SauceDemo login page
    When I login with valid credentials
    Then I should see the "Products" page
    When I add "sauce-labs-backpack" to the cart
    Then the cart badge should show "1"

  Scenario: Locked out user sees an error message
    Given I am on the SauceDemo login page
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message containing "Sorry, this user has been locked out"