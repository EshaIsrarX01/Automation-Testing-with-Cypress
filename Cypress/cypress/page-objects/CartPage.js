class CartPage {
  cartItems() {
    return cy.get('.cart_item');
  }

  removeButton(productName) {
    return cy.contains('.cart_item', productName).find('[data-test^="remove-"]');
  }

  checkoutButton() {
    return cy.get('[data-test="checkout"]');
  }
  
  continueShoppingButton() {
    return cy.get('[data-test="continue-shopping"]');
  }

  cartIcon() {
    return cy.get('.shopping_cart_link');
  }

  removeProduct(productName) {
    this.removeButton(productName).click();
  }

  proceedToCheckout() {
    this.checkoutButton().click();
  }

  continueShopping() {
    this.continueShoppingButton().click();
  }

  verifyItemCount(count) {
    if (count === 0) {
      this.cartItems().should('not.exist');
      this.cartIcon().should('not.contain', /^\d+$/);
    } else {
      this.cartItems().should('have.length', count);
      this.cartIcon().should('contain', String(count));
    }
  }
}

export default new CartPage();