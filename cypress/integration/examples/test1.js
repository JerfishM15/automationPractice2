/// <reference types="cypress" />
import HomePage from '../../support/pageObjects/HomePage';
import SignInLogInPage from '../../support/pageObjects/signInLogInPage';
import InformationPage from '../../support/pageObjects/informationPage';
import AccountStatusPage from '../../support/pageObjects/accountStatusPage';

const homePage = new HomePage();
const signUpLoginPage = new SignInLogInPage();
const informationPage = new InformationPage();
const accountStatusPage = new AccountStatusPage();


describe('Automation practice', () => {

  beforeEach(function() {  
    // Load the fixture data before each test
    cy.fixture('example.json').then((data) => {
      this.data = data;
    });

  });

  it('Test Case 1: Register User', function() {

     // Visit the automation exercise website
      cy.visit('/');

      // Verify that the home page is visible successfully
      homePage.titleText().should('be.visible');

      // Click on 'Signup / Login' button
      homePage.signUpLoginBtn().click();

      // Verify 'New User Signup!' is visible
      signUpLoginPage.newUserSignUpTitle().should('be.visible');

      // Enter name and email address
      signUpLoginPage.nameField().type(this.data.name);
      signUpLoginPage.emailField().type(this.data.email);

      // Click 'Signup' button
      signUpLoginPage.signUpBtn().click();

      // Verify that 'ENTER ACCOUNT INFORMATION' is visible
      informationPage.enterInfoTitle().should('be.visible');

      // check the 'Male' radio button
      informationPage.genderRadioBtn().check().should('be.checked');

      // Enter password
      informationPage.passwordField().type(this.data.password); 

      // Select day, month and year
      informationPage.selectDay().select(this.data.day);
      informationPage.selectMonth().select(this.data.month);
      informationPage.selectYear().select(this.data.year); 

      // Select checkbox 'Sign up for our newsletter!'
      informationPage.newsletterCheckbox().check().should('be.checked');

      // Select checkbox 'Receive special offers from our partners!'
      informationPage.offersCheckbox().check().should('be.checked');

      //Fill address information, first name, last name, company, address, country, state, city, zipcode, mobile number
      informationPage.firstNameField().type(this.data.name);
      informationPage.lastNameField().type(this.data.lastName);
      informationPage.companyField().type(this.data.company);
      informationPage.addressField().type(this.data.address);
      informationPage.countrySelect().select(this.data.country);
      informationPage.stateField().type(this.data.state);
      informationPage.cityField().type(this.data.city);
      informationPage.zipcodeField().type(this.data.zipcode);
      informationPage.mobileNumberField().type(this.data.mobile);

      // Click 'Create Account button'
      informationPage.createAccountBtn().click();

      // Verify that 'ACCOUNT CREATED!' is visible
      accountStatusPage.accountCreatedText().should('be.visible');

      // Click 'Continue' button
      accountStatusPage.continueBtn().click();

      // Verify that 'Logged in as Manuel' is visible  (review it)
      homePage.loginAstext().should('be.visible');

      // Click 'Delete Account' button
      homePage.deleteAccountBtn().click();

      // Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
      accountStatusPage.accountDeletedText().should('be.visible');
      accountStatusPage.continueBtn().click();



  });
  




  it('Test Case 2: Login User', function() {

    // Visit the automation exercise website
     cy.visit('/'); 
  
      // Verify that the home page is visible successfully  
      homePage.titleText().should('be.visible');

      // Click on 'Signup / Login' button
      homePage.signUpLoginBtn().click();

      // Verify 'Login to your account' is visible
      signUpLoginPage.loginToYourAccountTitle().should('be.visible');

      // Enter correct email address and password
      signUpLoginPage.loginEmailField().type(this.data.validEmail);
      signUpLoginPage.loginPasswordField().type(this.data.password);

      // Click 'Login' button
      signUpLoginPage.loginBtn().click();

      // Verify that 'Logged in as Manuel' is visible
      homePage.loginAstext().should('be.visible');

      // Click 'Delete Account' button
      //homePage.deleteAccountBtn().click();

      // Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
      //accountStatusPage.accountDeletedText().should('be.visible');
  
  
    });


    it('Test Case 3: Login User with incorrect email and password', function() {

      // Visit the automation exercise website
       cy.visit('/');

        // Verify that the home page is visible successfully
        homePage.titleText().should('be.visible');

        // Click on 'Signup / Login' button
        homePage.signUpLoginBtn().click();

        // Verify 'Login to your account' is visible
        signUpLoginPage.loginToYourAccountTitle().should('be.visible');

        // Enter incorrect email address and password
        signUpLoginPage.loginEmailField().type(this.data.email);
        signUpLoginPage.loginPasswordField().type(this.data.password);

        // Click 'Login' button
        signUpLoginPage.loginBtn().click();

        // Verify error 'Your email or password is incorrect!' is visible
        signUpLoginPage.incorrectLoginError().should('be.visible');

    });



    it('Test Case 4: Logout User', function() {

      // Visit the automation exercise website
       cy.visit('/');

      // Verify that the home page is visible successfully
       homePage.titleText().should('be.visible');

      // Click on 'Signup / Login' button
      homePage.signUpLoginBtn().click();
      
      // Verify 'Login to your account' is visible
      signUpLoginPage.loginToYourAccountTitle().should('be.visible');

      // Enter correct email address and password
      signUpLoginPage.loginEmailField().type(this.data.validEmail);
      signUpLoginPage.loginPasswordField().type(this.data.password);

      // Click 'Login' button
      signUpLoginPage.loginBtn().click();

      // Verify that 'Logged in as Manuel' is visible
      homePage.loginAstext().should('be.visible');

      // Click 'Logout' button
      homePage.logOutBtn().click();

      // Verify that user is navigated to login page
      signUpLoginPage.loginToYourAccountTitle().should('be.visible');

    });





});

