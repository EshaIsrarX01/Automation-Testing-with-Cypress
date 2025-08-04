class LoginPage {
  usernameInput() {
    return cy.get('#user-name');
  }

  passwordInput() {
    return cy.get('#password');
  }

  loginButton() {
    return cy.get('#login-button');
  }

  errorMessage() {
    return cy.get('[data-test="error"]');
  }

  performLogin(username, password) {
    this.usernameInput().type(username);
    this.passwordInput().type(password);
    this.loginButton().click();
  }

  verifyLoginError(message) {
    this.errorMessage().should('be.visible').and('contain', message);
  }
}
export default new LoginPage();