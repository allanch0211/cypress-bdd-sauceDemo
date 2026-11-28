import { When, Then } from '@badeball/cypress-cucumber-preprocessor';

When('inicia o checkout', () => {
  cy.goToCheckout();
});

When('informa dados pessoais obrigatórios válidos', () => {
  cy.fixture('checkout').then(({ valido }) => {
    cy.fillCheckoutForm(valido.firstName, valido.lastName, valido.postalCode);
    cy.goToContinue();
  });
});

When('tenta finalizar a compra sem informar os dados pessoais obrigatórios', () => {
  cy.goToContinue();
});

When('confirma a finalização da compra', () => {
  cy.goToFinishCheckout();
});

Then('o pedido deve ser concluído com sucesso', () => {
  cy.contains('Thank you for your order').should('be.visible');
});

Then('o sistema deve exibir uma mensagem de erro e impedir a finalização do pedido', () => {
  cy.get('[data-test="error"]').should('be.visible').and('contain', 'Error: First Name is required');

  cy.url().should('include', 'checkout-step-one');
});
