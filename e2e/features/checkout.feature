Feature: Checkout

  Scenario: checkout with valid details
    Given user is logged in
    And user has added the "Sauce Labs Backpack" to the cart
    When user completes checkout with first name "Sagun" last name "Sigdel" and postal code "44600"
    Then user should see the order success message