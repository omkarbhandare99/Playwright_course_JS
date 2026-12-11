
import { test as base, expect, Page } from '@playwright/test';
import { ObjectManger } from '../pageObjectsPractice/objectManager';

type MyFixtures = {
    objectManager: ObjectManger;
};

const test = base.extend<MyFixtures>({

    objectManager: async ({ browser }, use) => {

        // Setup
        const context = await browser.newContext();
        const page: Page = await context.newPage();

        const objectManager = new ObjectManger(page);

        // Pass fixture to test
        await use(objectManager);

        // Teardown
        await context.close();
    }

});

export { test, expect };
