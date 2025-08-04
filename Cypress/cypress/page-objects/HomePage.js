class HomePage {
  appLogo() {
    return cy.get('.app_logo');
  }

  productItems() {
    return cy.get('.inventory_item');
  }

  addToCartButton(productIndex) {
    return this.productItems().eq(productIndex).find('[data-test^="add-to-cart-"]');
  }
  
  shoppingCartLink() {
    return cy.get('.shopping_cart_link');
  }

  menuButton() {
    return cy.get('#react-burger-menu-btn');
  }

  logoutLink() {
    return cy.get('#logout_sidebar_link');
  }

  clickFirstProduct() {
    this.productItems().first().find('.inventory_item_name').click();
  }

  addProductToCartByIndex(index) {
    this.addToCartButton(index).click();
  }

  navigateToCart() {
    this.shoppingCartLink().click();
  }

  performLogout() {
    this.menuButton().click();
    this.logoutLink().click();
  }
}
export default new HomePage();