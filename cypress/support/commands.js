Cypress.Commands.add('visitCertificacao', () => {
  cy.visit('/certificacao')
})

Cypress.Commands.add('setMobilePortrait', () => {
  cy.viewport(412, 915)
})

Cypress.Commands.add('setMobileLandscape', () => {
  cy.viewport(915, 412)
})

Cypress.Commands.add('waitPageLoad', (time = 1000) => {
  cy.wait(time)
})

Cypress.Commands.add('goToFormularioCertificacao', () => {
  cy.contains('Inscreva-se agora!').scrollIntoView().should('be.visible')
  cy.waitPageLoad(2000)
})

Cypress.Commands.add('goToOutrosCursos', () => {
  cy.contains('Outros Cursos').scrollIntoView().should('be.visible')
  cy.waitPageLoad(2000)
})

Cypress.Commands.add('visitSite', () => {
  cy.visit('/site')
})

Cypress.Commands.add('goToFormularioSite', () => {
  cy.get('#i1ljoc').scrollIntoView().should('be.visible')
})

Cypress.Commands.add('goToProximosEventos', () => {
  cy.get('#iwzak9').scrollIntoView().should('be.visible')
})

Cypress.Commands.add('goToDepoimentos', () => {
  cy.contains('O QUE NOSSOS ALUNOS DIZEM?').scrollIntoView().should('be.visible')
})

Cypress.Commands.add('goToRedesSociaisSite', () => {
  cy.get('#igucsl').scrollIntoView().should('be.visible')
})