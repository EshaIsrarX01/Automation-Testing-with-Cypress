
import './commands';
require('cypress-xpath');

afterEach(() => {
  const specTitle = Cypress.spec.name;
  const testTitle = Cypress.currentTest.title;

  const screenshotName = `${specTitle} -- ${testTitle}`.replace(/[:\/]/g, '');

  cy.screenshot(screenshotName);
});