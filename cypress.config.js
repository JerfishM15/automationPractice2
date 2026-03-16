const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "https://automationexercise.com",
    specPattern: "cypress/integration/examples/*.js",
  },
});
