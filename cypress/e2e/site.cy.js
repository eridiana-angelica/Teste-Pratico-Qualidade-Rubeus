describe('Página Site', () => {
  beforeEach(() => {
    cy.visitSite()
    cy.waitPageLoad()
  })

  it('deve exibir os elementos principais da página', () => {
    cy.get('#ib5pe').scrollIntoView().should('be.visible')
    cy.get('#ip2h1').scrollIntoView().should('be.visible')
    cy.get('#ilmc2').scrollIntoView().should('be.visible')
    cy.get('#ier16').scrollIntoView().should('be.visible')
  })

  it('deve exibir a seção CONHEÇA NOSSOS DIFERENCIAIS', () => {
    cy.contains('CONHEÇA NOSSOS DIFERENCIAIS').scrollIntoView().should('be.visible')
  })

  it('deve exibir a seção PRÓXIMOS EVENTOS', () => {
    cy.goToProximosEventos()
  })

  it('deve exibir a seção O QUE NOSSOS ALUNOS DIZEM?', () => {
    cy.goToDepoimentos()
  })

  it('deve exibir o formulário NÃO FIQUE DE FORA!', () => {
    cy.goToFormularioSite()

    cy.get('input[name="pessoa.nome"]').should('be.visible')
    cy.get('input[name="pessoa.emailPrincipal"]').should('be.visible')
    cy.get('input[name="pessoa.telefonePrincipal"]').should('be.visible')
    cy.get('#rbBtnNext').should('be.visible')
    cy.get('#rbBtnNext').should('contain.text', 'Concluir')
  })

  it('deve iniciar com o botão CONCLUIR desabilitado', () => {
    cy.goToFormularioSite()
    cy.get('#rbBtnNext').should('be.disabled')
  })

  it('deve exibir a mensagem de validação no campo Email quando preenchido incorretamente', () => {
    cy.goToFormularioSite()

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

  it('deve reproduzir o bug que habilita o botão CONCLUIR com email incompleto', () => {
    cy.goToFormularioSite()

    cy.get('input[name="pessoa.nome"]').type('Usuario')
    cy.get('input[name="pessoa.emailPrincipal"]').type('usuario@teste.co')

    cy.get('#rbBtnNext').should('not.be.disabled')
  })

  it('deve exibir os botões Atendimento e WhatsApp no topo', () => {
    cy.get('#ib5pe').should('be.visible')
    cy.get('#ip2h1').should('be.visible')
  })

  it('deve exibir os botões INSTITUCIONAL e BIBLIOTECA na barra superior', () => {
    cy.get('#ilmc2').should('be.visible')
    cy.get('#ier16').should('be.visible')
  })

  it('deve exibir os botões NOSSOS DIFERENCIAIS, EVENTOS e DEPOIMENTOS no menu principal', () => {
    cy.get('#igmiox').should('be.visible')
    cy.get('#iycti4').should('be.visible')
    cy.get('#i5v5f6').should('be.visible')
  })

  it('deve exibir o botão FALAR COM CONSULTOR no menu principal', () => {
    cy.get('#iwj759').should('be.visible')
  })

  it('deve exibir o carrossel do banner principal', () => {
    cy.get('#iwhtfk').should('be.visible')
  })

  it('deve exibir os controles laterais de navegação do carrossel', () => {
    cy.get('#ijzvf2').should('be.visible')
    cy.get('#iytry6').should('be.visible')
  })

  it('deve exibir as 3 bolinhas de navegação do carrossel', () => {
    cy.get('#iq16fg .dot').should('have.length', 3)
  })

  it('deve permitir navegar entre os banners pelos controles laterais', () => {
    cy.get('#iytry6').should('be.visible').click()
    cy.waitPageLoad(500)

    cy.get('#ijzvf2').should('be.visible').click()
  })

  it('deve permitir navegar entre os banners pelas bolinhas de navegação', () => {
    cy.get('#iq16fg .dot').eq(0).click()
    cy.waitPageLoad(500)

    cy.get('#iq16fg .dot').eq(1).click()
    cy.waitPageLoad(500)

    cy.get('#iq16fg .dot').eq(2).click()
  })

  it('deve exibir 4 botões INSCREVA-SE AGORA! na seção PRÓXIMOS EVENTOS', () => {
    cy.goToProximosEventos()

    cy.get('#imczlg').should('be.visible')
    cy.get('#i7xkkv').should('be.visible')
    cy.get('#ihprpg').should('be.visible')
    cy.get('#iht3fq').should('be.visible')
  })

  it('deve exibir os 3 depoimentos principais', () => {
    cy.goToDepoimentos()

    cy.get('#iu1e8g').should('be.visible')
    cy.get('#idv5wk').should('be.visible')
    cy.get('#icjzau').should('be.visible')
  })

  it('deve exibir os blocos de redes sociais da seção principal', () => {
    cy.goToRedesSociaisSite()

    cy.get('#iowxol').should('be.visible')
    cy.get('#iv4sbv').should('be.visible')
    cy.get('#in1aw2').should('be.visible')
    cy.get('#ibg9i8').should('be.visible')
    cy.get('#iyoebg').should('be.visible')
  })

  it('deve direcionar os blocos de redes sociais da seção principal para os links corretos', () => {
    cy.goToRedesSociaisSite()

    cy.get('#iowxol')
      .should('have.attr', 'href', 'https://www.linkedin.com/company/rubeus/')

    cy.get('#iv4sbv')
      .should('have.attr', 'href', 'https://www.facebook.com/CanalRubeus')

    cy.get('#in1aw2')
      .should('have.attr', 'href', 'https://x.com/CanalRubeus')

    cy.get('#ibg9i8')
      .should('have.attr', 'href', 'https://www.youtube.com/@Rubeus')

    cy.get('#iyoebg')
      .should('have.attr', 'href', 'https://www.instagram.com/canalrubeus/')
  })

  it('deve exibir os ícones de redes sociais no topo da página', () => {
    cy.get('#iuowq').should('be.visible')
    cy.get('#i5aau').should('be.visible')
    cy.get('#icstg').should('be.visible')
    cy.get('#in0ql').should('be.visible')
    cy.get('#i5rqa').should('be.visible')
  })

  it('deve direcionar os ícones de redes sociais do topo para os links corretos', () => {
    cy.get('#iuowq')
      .should('have.attr', 'href', 'https://www.linkedin.com/company/rubeus/')

    cy.get('#i5aau')
      .should('have.attr', 'href', 'https://www.facebook.com/CanalRubeus')

    cy.get('#icstg')
      .should('have.attr', 'href', 'https://x.com/CanalRubeus')

    cy.get('#in0ql')
      .should('have.attr', 'href', 'https://www.youtube.com/@Rubeus')

    cy.get('#i5rqa')
      .should('have.attr', 'href', 'https://www.instagram.com/canalrubeus/')
  })

  it('deve exibir os ícones de redes sociais no rodapé', () => {
    cy.get('#imjlhg').scrollIntoView()

    cy.get('#ivmnr9').should('be.visible')
    cy.get('#ixax8x').should('be.visible')
    cy.get('#ic6rdi').should('be.visible')
    cy.get('#ilnvjq').should('be.visible')
  })

  it('deve direcionar os ícones de redes sociais do rodapé para os links corretos', () => {
    cy.get('#imjlhg').scrollIntoView()

    cy.get('#ivmnr9')
      .should('have.attr', 'href', 'https://www.facebook.com/CanalRubeus')

    cy.get('#ixax8x')
      .should('have.attr', 'href', 'https://www.linkedin.com/company/rubeus/')

    cy.get('#ic6rdi')
      .should('have.attr', 'href', 'https://www.youtube.com/@Rubeus')

    cy.get('#ilnvjq')
      .should('have.attr', 'href', 'https://www.instagram.com/canalrubeus/')
  })

  it('deve exibir os links Institucional, Fale Conosco e Política de Privacidade no rodapé', () => {
    cy.get('#iizodl').scrollIntoView()

    cy.get('#ifpp8g').should('be.visible')
    cy.get('#io3raj').should('be.visible')
    cy.get('#i7j91g').should('be.visible')
  })

  it('deve carregar a página em mobile retrato', () => {
    cy.setMobilePortrait()
    cy.visitSite()

    cy.window().then((win) => {
      expect(win.innerWidth).to.equal(412)
      expect(win.innerHeight).to.equal(915)
    })

    cy.get('#iwhtfk').should('be.visible')
  })

  it('deve carregar a página em mobile paisagem', () => {
    cy.setMobileLandscape()
    cy.visitSite()

    cy.window().then((win) => {
      expect(win.innerWidth).to.equal(915)
      expect(win.innerHeight).to.equal(412)
    })

    cy.get('#iwhtfk').should('be.visible')
  })

  it('TESTE BUG - deve direcionar o botão Atendimento para uma página de atendimento', () => {
    cy.get('#ipkda')
      .should('have.attr', 'href')
      .and('not.eq', 'https://web.whatsapp.com/')
  })

  it('TESTE BUG - deve iniciar conversa no WhatsApp ao clicar no botão WhatsApp', () => {
    cy.get('#iks3g')
      .should('have.attr', 'href')
      .and('not.eq', 'https://web.whatsapp.com/')
  })

  it('TESTE BUG - deve direcionar o botão INSTITUCIONAL para a página institucional', () => {
    cy.get('#ilmc2')
      .should('have.attr', 'href')
      .and('not.eq', 'https://rubeus.com.br/')
  })

  it('TESTE BUG - deve direcionar o botão BIBLIOTECA para a biblioteca da instituição', () => {
    cy.get('#ier16')
      .should('have.attr', 'href')
      .and('not.eq', 'https://crmrubeus.zendesk.com/hc/pt-br')
  })

  it('TESTE BUG - deve direcionar o botão FALAR COM CONSULTOR para um contato válido de WhatsApp', () => {
    cy.get('#iwj759')
      .parents('a')
      .first()
      .should('have.attr', 'href')
      .and('not.eq', 'https://web.whatsapp.com/')
  })

  it('TESTE BUG - deve manter navegação interna ao clicar em NOSSOS DIFERENCIAIS', () => {
  cy.get('#igmiox')
    .find('a')
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

it('TESTE BUG - deve manter navegação interna ao clicar em EVENTOS', () => {
  cy.get('#iycti4')
    .find('a')
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

it('TESTE BUG - deve manter navegação interna ao clicar em DEPOIMENTOS', () => {
  cy.get('#i5v5f6')
    .find('a')
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

  it('TESTE BUG - o primeiro botão INSCREVA-SE AGORA! deveria permanecer na página Site e apontar para o formulário', () => {
  cy.get('#imczlg')
    .parents('a')
    .first()
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

it('TESTE BUG - o segundo botão INSCREVA-SE AGORA! deveria permanecer na página Site e apontar para o formulário', () => {
  cy.get('#i7xkkv')
    .parents('a')
    .first()
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

it('TESTE BUG - o terceiro botão INSCREVA-SE AGORA! deveria permanecer na página Site e apontar para o formulário', () => {
  cy.get('#ihprpg')
    .parents('a')
    .first()
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})

it('TESTE BUG - o quarto botão INSCREVA-SE AGORA! deveria permanecer na página Site e apontar para o formulário', () => {
  cy.get('#iht3fq')
    .parents('a')
    .first()
    .should('have.attr', 'href')
    .and('match', /(#|\/site)/)
})
})