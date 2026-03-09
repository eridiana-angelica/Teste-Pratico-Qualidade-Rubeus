const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  e2e: {
    baseUrl: 'https://qualidade.apprbs.com.br',
    defaultCommandTimeout: 10000,
    screenshotOnRunFailure: true,
  },
});
