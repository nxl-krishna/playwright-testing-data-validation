import { expect } from '@playwright/test';

export class RegisterPage {

  constructor(page) {
    this.page = page;
  }

  locators = {
    form: "#basicBootstrapForm",
    firstNameInput: "input[ng-model='FirstName']",
    lastNameInput: "input[ng-model='LastName']",
    addressTextarea: "textarea[ng-model='Adress']",
    emailInput: "input[ng-model='EmailAdress']",
    phoneInput: "input[ng-model='Phone']",
    maleRadio: "input[name='radiooptions'][value='Male']",
    femaleRadio: "input[name='radiooptions'][value='FeMale']",
    cricketCheckbox: "#checkbox1",
    moviesCheckbox: "#checkbox2",
    hockeyCheckbox: "#checkbox3",
    skillsSelect: "#Skills",
    yearSelect: "#yearbox",
    monthSelect: "select[ng-model='monthbox']",
    daySelect: "#daybox",
    passwordInput: "#firstpassword",
    confirmPasswordInput: "#secondpassword",
    submitButton: "#submitbtn",
  };

  //ACTIONS
  
  async navigateTo(url) {
    await this.page.goto(url);
  }

  async isDisplayed() {
    await expect(this.page.locator(this.locators.form)).toBeVisible();
  }

  async register(data) {
    // Sirf fill kar rahe hain, verify nahi
    await this.page.locator(this.locators.firstNameInput).fill(data.firstName);
    await this.page.locator(this.locators.lastNameInput).fill(data.lastName);
    await this.page.locator(this.locators.addressTextarea).fill(data.address);
    await this.page.locator(this.locators.emailInput).fill(data.email);
    await this.page.locator(this.locators.phoneInput).fill(data.phone);

    if (data.gender === 'Male') await this.page.locator(this.locators.maleRadio).click();
    else await this.page.locator(this.locators.femaleRadio).click();

    if (data.hobbies.includes('Cricket')) await this.page.locator(this.locators.cricketCheckbox).click();
    if (data.hobbies.includes('Movies')) await this.page.locator(this.locators.moviesCheckbox).click();
    
    await this.page.locator(this.locators.skillsSelect).selectOption(data.skill);
    
    await this.page.locator(this.locators.yearSelect).selectOption(data.year);
    await this.page.locator(this.locators.monthSelect).selectOption(data.month);
    await this.page.locator(this.locators.daySelect).selectOption(data.day);

    await this.page.locator(this.locators.passwordInput).fill(data.password);
    await this.page.locator(this.locators.confirmPasswordInput).fill(data.password);
  }

  async submit() {
    await this.page.locator(this.locators.submitButton).click();
  }

  async verifySubmissionSuccess() {
    // await expect(this.page).toHaveURL(/.*WebTable.html/);
  }


  // --- NEW: INDIVIDUAL ASSERTION METHODS 

  async verifyFirstName(expectedValue) {
    await expect(this.page.locator(this.locators.firstNameInput)).toHaveValue(expectedValue);
  }

  async verifyLastName(expectedValue) {
    await expect(this.page.locator(this.locators.lastNameInput)).toHaveValue(expectedValue);
  }

  async verifyAddress(expectedValue) {
    await expect(this.page.locator(this.locators.addressTextarea)).toHaveValue(expectedValue);
  }

  async verifyEmail(expectedValue) {
    await expect(this.page.locator(this.locators.emailInput)).toHaveValue(expectedValue);
  }

  async verifyPhone(expectedValue) {
    await expect(this.page.locator(this.locators.phoneInput)).toHaveValue(expectedValue);
  }

  async verifyGender(gender) {
    if (gender === 'Male') {
      await expect(this.page.locator(this.locators.maleRadio)).toBeChecked();
    } else {
      await expect(this.page.locator(this.locators.femaleRadio)).toBeChecked();
    }
  }

  async verifySkill(expectedValue) {
    await expect(this.page.locator(this.locators.skillsSelect)).toHaveValue(expectedValue);
  }

  async verifyDOB(year, month, day) {
    await expect(this.page.locator(this.locators.yearSelect)).toHaveValue(year);
    await expect(this.page.locator(this.locators.monthSelect)).toHaveValue(month);
    await expect(this.page.locator(this.locators.daySelect)).toHaveValue(day);
  }
}