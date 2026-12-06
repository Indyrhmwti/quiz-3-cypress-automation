import LoginPage from '../pages/LoginPage';

describe('Login - POM with Intercept', () => {

  // LOGIN-01: Successful Login
  it('LOGIN-01 - successful login with valid credentials', () => {
    cy.intercept(
      'GET',
      '**/web/index.php/api/v2/dashboard/**'
    ).as('dashboardAPI');

    LoginPage.visit();
    LoginPage.login('Admin', 'admin123');

    cy.wait('@dashboardAPI')
      .its('response.statusCode')
      .should('eq', 200);

    cy.url().should('include', '/dashboard');
    cy.get('h6').should('contain.text', 'Dashboard');
  });


  // LOGIN-02: Invalid Username and Password
  it('LOGIN-02 - reject invalid username and password', () => {
    cy.intercept('POST', '**/auth/validate', (req) => {
      expect(req.body).to.include('wrong_user');
      expect(req.body).to.include('wrong_password');
    }).as('invalidBothCredentials');

    LoginPage.visit();
    LoginPage.login('wrong_user', 'wrong_password');

    cy.wait('@invalidBothCredentials')
      .its('response')
      .should('exist');

    LoginPage.error()
      .should('be.visible')
      .and('contain.text', 'Invalid credentials');
  });


  // LOGIN-03: Both Fields Empty
  it('LOGIN-03 - required validation when both fields are empty', () => {
    cy.intercept('POST', '**/auth/validate').as('emptyCredentials');

    LoginPage.visit();
    LoginPage.login('', '');

    cy.get('.oxd-input-field-error-message')
      .should('have.length.at.least', 1);

    cy.get('@emptyCredentials.all')
      .should('have.length', 0);

    cy.url().should('include', '/auth/login');
  });


  // LOGIN-04: Username Empty
  it('LOGIN-04 - required validation when username is empty', () => {
    cy.intercept('POST', '**/auth/validate', (req) => {
      expect(req.body).to.include('admin123');
      expect(req.body).not.to.include('username=');
    }).as('emptyUsernameRequest');

    LoginPage.visit();
    LoginPage.login('', 'admin123');

    cy.get('.oxd-input-field-error-message')
      .should('be.visible')
      .and('contain.text', 'Required');

    cy.get('@emptyUsernameRequest.all')
      .should('have.length', 0);
  });


  // LOGIN-05: Password Empty
  it('LOGIN-05 - required validation when password is empty', () => {
    cy.intercept('POST', '**/auth/validate', (req) => {
      expect(req.body).to.include('username=Admin');
      expect(req.body).not.to.include('password=');
    }).as('emptyPasswordRequest');

    LoginPage.visit();
    LoginPage.login('Admin', '');

    cy.get('.oxd-input-field-error-message')
      .should('be.visible')
      .and('contain.text', 'Required');

    cy.get('@emptyPasswordRequest.all')
      .should('have.length', 0);
  });


  // LOGIN-06: Password Masked
  it('LOGIN-06 - password is masked', () => {
    cy.intercept(
      'GET',
      '**/web/index.php/core/i18n/messages'
    ).as('loginMessages');

    LoginPage.visit();

    cy.wait('@loginMessages')
      .its('response.statusCode')
      .should('eq', 200);

    LoginPage.password()
      .should('have.attr', 'type', 'password');
  });


  // LOGIN-07: Login Form Controls
  it('LOGIN-07 - login form controls are visible and enabled', () => {
    cy.intercept(
      'GET',
      '**/web/index.php/auth/login'
    ).as('loginPageRequest');

    LoginPage.visit();

    cy.wait('@loginPageRequest')
      .its('response.statusCode')
      .should('eq', 200);

    LoginPage.username().should('be.visible').and('be.enabled');
    LoginPage.password().should('be.visible').and('be.enabled');
    LoginPage.loginButton().should('be.visible').and('be.enabled');
  });


  // LOGIN-08: Forgot Password
  it('LOGIN-08 - open forgot password page', () => {
    cy.intercept(
      'GET',
      '**/web/index.php/auth/requestPasswordResetCode'
    ).as('forgotPasswordPage');

    LoginPage.visit();

    cy.contains('Forgot your password?').click();

    cy.wait('@forgotPasswordPage')
      .its('response.statusCode')
      .should('eq', 200);

    cy.url().should('include', 'requestPasswordResetCode');
  });

});
