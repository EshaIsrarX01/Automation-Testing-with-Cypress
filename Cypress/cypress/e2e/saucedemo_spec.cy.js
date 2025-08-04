import loginPage from '../page-objects/LoginPage';
import homePage from '../page-objects/HomePage';
import productDetailsPage from '../page-objects/ProductDetailsPage';
import cartPage from '../page-objects/CartPage';
import checkoutInfoPage from '../page-objects/CheckoutInfoPage';
import checkoutOverviewPage from '../page-objects/CheckoutOverviewPage';

describe('Saucedemo Application Test Suite', () => {

  beforeEach(() => {
    cy.visit('/');
  });

  // Tests for Login and Logout
  describe('User Authentication', () => {
    beforeEach(() => {
      cy.visit('/');
    });

    it('Should display an error message for an invalid login attempt', () => {
      const wrongUsername = 'invalid_user';
      const wrongPassword = 'invalid_password';
      const expectedErrorMessage = 'Epic sadface: Username and password do not match any user in this service';
      loginPage.performLogin(wrongUsername, wrongPassword);
      loginPage.verifyLoginError(expectedErrorMessage);
    });

    it('Should successfully log in and verify navigation to the home page', () => {
      cy.login('standard_user', 'secret_sauce');
      cy.url().should('include', '/inventory.html');
      homePage.appLogo().should('be.visible').and('contain', 'Swag Labs');
    });

    it('Should successfully log out a user', () => {
      cy.login('standard_user', 'secret_sauce');
      homePage.performLogout();
      cy.url().should('eq', Cypress.config('baseUrl') + '/');
      loginPage.loginButton().should('be.visible');
    });
  });


  // Tests for Homepage and Product Functionality
  describe('Homepage Functionality', () => {
    beforeEach(() => {
        cy.login('standard_user', 'secret_sauce');
    });

    it('Should verify the correct number of products are displayed', () => {
      homePage.productItems().should('have.length', 6);
    });

    it('Should add the first product to the cart from the home page', () => {
      homePage.addProductToCartByIndex(0);
      homePage.shoppingCartLink().should('contain', '1');
    });

    it('Should add the last product to the cart from the home page', () => {
      homePage.addProductToCartByIndex(5);
      homePage.shoppingCartLink().should('contain', '1');
    });

    it('Should navigate to a product details page after clicking a product name', () => {
      homePage.productItems().eq(0).find('.inventory_item_name').click();
      cy.url().should('include', '/inventory-item.html');
      productDetailsPage.productNameTitle().should('be.visible');
    });
  });


  // Tests for Shopping Cart Functionality
  describe('Shopping Cart', () => {
    beforeEach(() => {
      cy.login('standard_user', 'secret_sauce');
      homePage.addProductToCartByIndex(0);
      homePage.addProductToCartByIndex(1);
      homePage.navigateToCart();
    });

    it('Should verify that products added on the home page are visible in the cart', () => {
      cartPage.verifyItemCount(2);
      cartPage.removeButton('Sauce Labs Backpack').should('be.visible');
    });

    it('Should remove a product from the cart', () => {
      cartPage.removeProduct('Sauce Labs Backpack');
      cartPage.verifyItemCount(1);
    });

    it('Should remove all products from the cart and show an empty cart', () => {
      cartPage.removeProduct('Sauce Labs Backpack');
      cartPage.verifyItemCount(1);
      cartPage.removeProduct('Sauce Labs Bike Light');
      cartPage.verifyItemCount(0);
    });
  });


  // Tests for Checkout Process
  describe('Checkout Process', () => {
    beforeEach(() => {
      cy.login('standard_user', 'secret_sauce');
      homePage.addProductToCartByIndex(0);
      homePage.addProductToCartByIndex(1);
      homePage.navigateToCart();
      cartPage.proceedToCheckout();
    });

    it('Should add multiple products and successfully complete the checkout', () => {
      checkoutInfoPage.fillOutInfo('Ali', 'Ahmed', '987650');
      cy.url().should('include', '/checkout-step-two.html');
      checkoutOverviewPage.finishCheckout();
      cy.url().should('include', '/checkout-complete.html');
      checkoutOverviewPage.verifyCompletion('Thank you for your order!');
    });

    it('Should display an error if personal information is not provided', () => {
      checkoutInfoPage.continueButton().click();
      cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Error: First Name is required');
    });
  });

  describe('Test States', () => {
    beforeEach(() => {
        cy.login('standard_user', 'secret_sauce');
    });

    it('Should have a passing assertion', () => {
      cy.url().should('include', '/inventory.html');
    });

    it('A new pending test for future implementation');

    it('This is a completed test and will now pass', () => {
        cy.log('This pending test has been completed.');
        cy.wrap(true).should('be.true');
    });

    it('This is no longer a skipped test', () => {
      cy.log('This test will now run successfully.');
      cy.get('.footer').should('be.visible');
    });

    it('should have a long title to see how the report handles it', () => {
      homePage.appLogo().should('be.visible');
    });

    it('Should verify the footer text on the home page', () => {
      const currentYear = new Date().getFullYear();
      cy.get('.footer_copy').should('contain', `© ${currentYear} Sauce Labs. All Rights Reserved.`);
    });
    it('Another pending test to be implemented later');
  });
});
