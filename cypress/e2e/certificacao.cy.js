describe('Página Certificação', () => {
  beforeEach(() => {
    cy.visitCertificacao()
    cy.waitPageLoad()
  })

  it('deve exibir os elementos principais da página', () => {
    cy.contains('Quero me certificar').scrollIntoView().should('be.visible')
    cy.contains('Inscreva-se agora!').scrollIntoView().should('be.visible')
    cy.contains('Outros Cursos').scrollIntoView().should('be.visible')
  })

  it('deve exibir o formulário principal', () => {
    cy.goToFormularioCertificacao()

    cy.get('input[name="pessoa.nome"]').should('be.visible')
    cy.get('input[name="pessoa.telefonePrincipal"]').should('be.visible')
    cy.get('input[name="pessoa.emailPrincipal"]').should('be.visible')

    cy.get('#rbBtnNext').should('be.visible')
    cy.get('#rbBtnNext').should('contain.text', 'Avançar')
  })

  it('deve iniciar com o botão AVANÇAR desabilitado', () => {
    cy.goToFormularioCertificacao()
    cy.get('#rbBtnNext').should('be.disabled')
  })

  it('deve exibir a mensagem de validação no campo Email quando preenchido incorretamente', () => {
    cy.goToFormularioCertificacao()

    cy.get('input[name="pessoa.emailPrincipal"]')
      .clear()
      .type('usuario.teste124@')
      .blur()

    cy.get('input[name="pessoa.emailPrincipal"]')
      .should('have.class', 'invalidField')
      .parent()
      .find('span[name="validationMessage"]')
      .should('be.visible')
      .and('contain.text', 'Preencha este campo')
  })

  it('deve reproduzir o bug que habilita o botão AVANÇAR com email incompleto', () => {
    cy.goToFormularioCertificacao()

    cy.get('input[name="pessoa.nome"]').type('Usuario')
    cy.get('input[name="pessoa.emailPrincipal"]').type('usuario@teste.co')

    cy.get('#rbBtnNext').should('not.be.disabled')
  })

  it('deve reproduzir o bug que habilita o botão AVANÇAR com telefone incompleto', () => {
    cy.goToFormularioCertificacao()

    cy.get('input[name="pessoa.nome"]').click().type('Usuario')
    cy.get('input[name="pessoa.telefonePrincipal"]').click().type('8191234567')
    cy.get('input[name="pessoa.emailPrincipal"]').click().type('usuario@teste.com')

    cy.get('#rbBtnNext').should('not.be.disabled')
  })

  it('deve exibir a seção Outros Cursos', () => {
    cy.goToOutrosCursos()
  })

  it('deve exibir 3 cards na seção Outros Cursos', () => {
    cy.goToOutrosCursos()

    cy.get('#ijjke1').should('be.visible')
    cy.get('#itjxz1').should('be.visible')
    cy.get('#i6e41h').should('be.visible')
  })

  it('deve reproduzir o bug que exibe a mensagem de base legal ao clicar em AVANÇAR', () => {
    cy.goToFormularioCertificacao()

    cy.get('input[name="pessoa.nome"]').click().type('Usuario')
    cy.get('input[name="pessoa.telefonePrincipal"]').click().type('81912345678')
    cy.get('input[name="pessoa.emailPrincipal"]').click().type('usuario@teste.com')

    cy.get('#rbBtnNext').click()

    cy.get('#toast-container').should('be.visible')
    cy.get('#toast-container li')
      .should('be.visible')
      .and('contain.text', 'É necessário informar a base legal')
  })

  it('deve carregar a página em modo mobile retrato', () => {
    cy.setMobilePortrait()
    cy.visitCertificacao()

    cy.window().then((win) => {
      expect(win.innerWidth).to.equal(412)
      expect(win.innerHeight).to.equal(915)
    })

    cy.get('#iwgqid').should('be.visible')
  })

  it('deve carregar a página em modo mobile paisagem', () => {
    cy.setMobileLandscape()
    cy.visitCertificacao()

    cy.window().then((win) => {
      expect(win.innerWidth).to.equal(915)
      expect(win.innerHeight).to.equal(412)
    })

    cy.get('#iwgqid').should('be.visible')
  })

  it('deve exibir os 4 botões de redes sociais do rodapé com direcionamento correto', () => {
    cy.get('#io0o4o').scrollIntoView()

    cy.get('#io0o4o')
      .should('be.visible')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'href', 'https://www.facebook.com/CanalRubeus')

    cy.get('#il7i3x')
      .should('be.visible')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'href', 'https://www.instagram.com/canalrubeus/')

    cy.get('#i2m2tn')
      .should('be.visible')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'href', 'https://www.linkedin.com/company/rubeus/')

    cy.get('#ifpwp7')
      .should('be.visible')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'href', 'https://www.tiktok.com/@rubeusoficial')
  })

  it('TESTE BUG - deve exibir o texto correto "Saiba mais" nos 3 cards da seção Outros Cursos', () => {
    cy.goToOutrosCursos()

    cy.get('#ijjke1').should('contain.text', 'Saiba mais')
    cy.get('#itjxz1').should('contain.text', 'Saiba mais')
    cy.get('#i6e41h').should('contain.text', 'Saiba mais')
  })

  it('TESTE BUG - deve direcionar o botão "Quero me certificar" para https://rubeus.com.br/', () => {
    cy.get('#ixy3u1')
      .should('have.attr', 'href', 'https://rubeus.com.br/')
  })

  it('TESTE BUG - deve navegar ao clicar no primeiro card da seção Outros Cursos', () => {
    cy.goToOutrosCursos()

    cy.location('href').then((urlAntes) => {
      cy.get('#inawao')
        .invoke('removeAttr', 'target')
        .click({ force: true })

      cy.location('href').should('not.eq', urlAntes)
    })
  })

  it('TESTE BUG - deve navegar ao clicar no segundo card da seção Outros Cursos', () => {
    cy.goToOutrosCursos()

    cy.location('href').then((urlAntes) => {
      cy.get('#inzf4v')
        .invoke('removeAttr', 'target')
        .click({ force: true })

      cy.location('href').should('not.eq', urlAntes)
    })
  })

  it('TESTE BUG - deve navegar ao clicar no terceiro card da seção Outros Cursos', () => {
    cy.goToOutrosCursos()

    cy.location('href').then((urlAntes) => {
      cy.get('#i90t3o')
        .invoke('removeAttr', 'target')
        .click({ force: true })

      cy.location('href').should('not.eq', urlAntes)
    })
  })
})