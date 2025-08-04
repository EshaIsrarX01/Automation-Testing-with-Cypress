import loginPage from '../page-objects/LoginPage';

Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  loginPage.performLogin(username, password);
});