const { test: base, expect } = require('@playwright/test');
const { ObjectManger } = require('../pageObjectsPractice/objectManager');

const test = base.extend({

    objectManager: async ({ browser }, use) => {

        // Setup
        const context = await browser.newContext();
        const page = await context.newPage();

        const objectManager = new ObjectManger(page);

        // Pass fixture to test
        await use(objectManager);

        // Teardown
        await context.close();
    }

});

module.exports = { test, expect };