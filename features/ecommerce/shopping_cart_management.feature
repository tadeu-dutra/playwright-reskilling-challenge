Feature: Shopping Cart Management
  User Story: ECOM-002 - Shopping Cart Management
  As a customer
  I want to add products to my cart and manage the contents
  So that I can purchase multiple items in a single transaction

  @ecommerce @cart @positive
  Scenario: Add single product from PLP
    Given I am on the Shop page
    And I see a product I want to purchase
    When I click "Add to cart" on that product
    Then the cart icon in header should update with item count

  @ecommerce @cart @positive
  Scenario: Add single product from PDP
    Given I am on the Shop page
    And I see a product I want to purchase
    And I open the product details page
    When I click "Add to cart" on PDP
    Then I should see a confirmation message
    And the cart icon in header should update with item count

  @ecommerce @cart @positive
  Scenario: Show all details for products added to the cart
    Given I have added 2 products to my cart
    When I navigate to the cart page
    Then I should see 2 added items with details
    And I should see 2 product images
    And I should see 2 product names and prices
    And I should see 2 quantity selectors
    And I should see 2 remove item buttons

  @ecommerce @cart @positive
  Scenario: Show the correct price for each product in the cart
    Given I have added the following products to my cart
      | product              | price   |
      | Canon Antique Camera | $400.00 |
      | Headphone            | $200.00 |
      | Toys                 | $50.00  |
    When I navigate to the cart page
    Then I should see the correct prices for each product

  @ecommerce @cart @positive
  Scenario Outline: Show the expected price after adding a product to the cart
    Given I am on the Shop page
    And I add the product "<product_name>" to the cart
    When I navigate to the cart page
    Then the item price should be "<price>"

    Examples:
        | product_name         | price  |
        | Canon Antique Camera | 400.00 |
        | Headphone            | 200.00 |
        | Branded Converse     | 150.00 |
        | Toys                 | 50.00  |
