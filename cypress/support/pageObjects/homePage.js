class HomePage {


    titleText() {
        return cy.get('a > img');
    }

    signUpLoginBtn() {
        return cy.get('a[href="/login"]');
    }


    loginAstext() {
        return cy.get('b');
    }

    
    deleteAccountBtn() {
        return cy.get('a[href="/delete_account"]');
    }


    logOutBtn() {
        return cy.get('[href="/logout"]');
    }






}

export default HomePage;