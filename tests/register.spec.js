import { test } from '@playwright/test';
import { RegisterPage } from './register.page';
import testData from './testdata.json';

const tags = ['@register', '@smoke', '@demoautomation'];
test.describe('Register Tests - Individual Field Validation', { tag: tags }, () => {

  test('Verify register validation step-by-step', async ({ page }) => {
    // 1. Setup
    const registerPage = new RegisterPage(page);
    await registerPage.navigateTo(testData.urls.register);
    await registerPage.isDisplayed();

    // 2. Action: Fill Form
    await registerPage.register(testData.register);

    // 3. VERIFICATION
    
    
    await test.step('Verify Name Fields', async () => {
        await registerPage.verifyFirstName(testData.register.firstName);
        await registerPage.verifyLastName(testData.register.lastName);
    });

    await test.step('Verify Contact Details', async () => {
        await registerPage.verifyAddress(testData.register.address);
        await registerPage.verifyEmail(testData.register.email);
        await registerPage.verifyPhone(testData.register.phone);
    });

    await test.step('Verify Personal Details', async () => {
        await registerPage.verifyGender(testData.register.gender);
        await registerPage.verifySkill(testData.register.skill);
        await registerPage.verifyDOB(
            testData.register.year, 
            testData.register.month, 
            testData.register.day
        );
    });

    // 4. Submit
    await registerPage.submit();
    await registerPage.verifySubmissionSuccess();
  });

});