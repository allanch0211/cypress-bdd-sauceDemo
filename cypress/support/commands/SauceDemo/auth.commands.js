Cypress.Commands.add('login', (user, pass) => {
  cy.get('[data-test="username"]').type(user);
  cy.get('[data-test="password"]').type(pass);
});

Cypress.Commands.add('clickLogin', () => {
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add('loginComUsuario', (tipo) => {
  cy.fixture('users').then((usuarios) => {
    const dados = usuarios[tipo];
    if (!dados) {
      throw new Error(`Tipo de usuário não encontrado na fixture: "${tipo}"`);
    }
    cy.login(dados.user, dados.pass);
  });
});
