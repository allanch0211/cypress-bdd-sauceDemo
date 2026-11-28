import { When, Then } from '@badeball/cypress-cucumber-preprocessor';

When('possui um produto adicionado ao carrinho', () => {
  cy.addProductToCart('sauce-labs-backpack');
});

When('acessa o carrinho', () => {
  cy.goToCart();
});

Then('o sistema deve exibir o carrinho com o produto adicionado', () => {
  cy.get('[data-test="title"]').should('contain', 'Your Cart');
  cy.get('[data-test="item-quantity"]').should('contain', '1');
  cy.get('[data-test="inventory-item-name"]').should('contain', 'Sauce Labs Backpack');
});
