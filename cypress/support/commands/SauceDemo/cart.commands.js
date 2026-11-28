Cypress.Commands.add('addProductToCart', (productSlug) => {
  cy.get(`[data-test="add-to-cart-${productSlug}"]`).click();
});

Cypress.Commands.add('removeProductFromCart', (productSlug) => {
  cy.get(`[data-test="remove-${productSlug}"]`).click();
});

Cypress.Commands.add('goToCart', () => {
  cy.get('[data-test="shopping-cart-link"]').click();
});

Cypress.Commands.add('goToCheckout', () => {
  cy.get('[data-test="checkout"]').click();
});
