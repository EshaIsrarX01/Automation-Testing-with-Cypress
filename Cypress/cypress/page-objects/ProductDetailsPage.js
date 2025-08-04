class ProductDetailsPage {
  productNameTitle() {
    return cy.get('.inventory_details_name');
  }

  backToProductsButton() {
    return cy.get('[data-test="back-to-products"]');
  }
}
export default new ProductDetailsPage();