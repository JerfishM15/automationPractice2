class AccountStatusPage {

    accountCreatedText() {
        return cy.get('h2[data-qa="account-created"]');
    }

    continueBtn() {
        return cy.get('[data-qa="continue-button"]');
    }

    accountDeletedText() {
        return cy.get('h2[data-qa="account-deleted"]');
    }



}
export default AccountStatusPage;