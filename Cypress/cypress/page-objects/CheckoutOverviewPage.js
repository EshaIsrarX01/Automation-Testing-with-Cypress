class CheckoutOverviewPage {
  
  finishButton() {
    return cy.get('[data-test="finish"]');
  }

  completeHeader() {
    return cy.get('.complete-header');
  }

  
  finishCheckout() {
    this.finishButton().click();
  }

  verifyCompletion(message) {
    this.completeHeader().should('be.visible').and('contain', message);
  }
}
export default new CheckoutOverviewPage();