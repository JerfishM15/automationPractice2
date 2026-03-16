class SignInLogInPage {

  
    newUserSignUpTitle() {
        return cy.get('.signup-form > h2');
    }

    nameField() {
        return cy.get('input[name="name"]');
    }


    emailField() {
        return cy.get('[data-qa="signup-email"]');
    }

    signUpBtn() {
        return cy.get('[data-qa="signup-button"]');
    }

    loginToYourAccountTitle() {
        return cy.get('.login-form > h2');
    }

    loginEmailField() {
        return cy.get('[data-qa="login-email"]');
    }

    loginPasswordField() {
        return cy.get('[data-qa="login-password"]');
    }

    loginBtn() {
        return cy.get('[data-qa="login-button"]');
    }

    incorrectLoginError() {
        return cy.get('.login-form > form > p');
    }

}

export default SignInLogInPage;