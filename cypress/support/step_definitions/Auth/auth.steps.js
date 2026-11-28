import { Given } from '@badeball/cypress-cucumber-preprocessor';

Given('que o usuário está autenticado', () => {
  cy.visit('/');
  cy.loginComUsuario('valido');
  cy.clickLogin();

  // Validação de login
  cy.get('[data-test="title"]').should('contain', 'Products');
});
