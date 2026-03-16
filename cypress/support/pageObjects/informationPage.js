class InformationPage {

        enterInfoTitle() {
            return cy.get('.login-form >h2');
        }
         

        genderRadioBtn() {
            return cy.get('#id_gender1');
        }


        passwordField() {   
            return cy.get('#password');
        }

        selectDay() {
            return cy.get('#days');
        }

        selectMonth() {
            return cy.get('#months');
        }  

        selectYear() {
            return cy.get('#years');
        }

        newsletterCheckbox() {
            return cy.get('#newsletter');
        }

        offersCheckbox() {
            return cy.get('#optin');
        }


        firstNameField() {
            return cy.get('#first_name');
        }

        lastNameField() {
            return cy.get('#last_name');
        }

        companyField() {
            return cy.get('#company');
        }

        addressField() {
            return cy.get('#address1');
        }

        countrySelect() {
            return cy.get('#country');
        }

        stateField() {
            return cy.get('#state');
        }

        cityField() {
            return cy.get('#city');
        }

        zipcodeField() {
            return cy.get('#zipcode');
        }

        mobileNumberField() {
            return cy.get('#mobile_number');
        }

        createAccountBtn() {
            return cy.get('[data-qa="create-account"]');
        }















}
export default InformationPage;