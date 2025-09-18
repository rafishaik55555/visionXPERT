import { test, expect } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe('Claims > Verify user can create and submit a secondary claim', { tag: '@claims' }, () => {
  test('[T55487]', async ({
    loginPage,
    leftPanelPage,
    patientSearchPage,
    patientUiHelper,
    randomDataGenerator,
    headerPage,
    patientViewPage,
    invoicePage,
    patientModalPage,
    claimsTrackingPage,
    claimsSummaryPage,
    diagnosisCodesModifiersModalPage,
    settingsPage,
    organizationPageForPms,
    page
  }) => {
    const patient = randomDataGenerator.createRandomPatient();
    const primaryInsuranceId = randomDataGenerator.generateRandomNumber();
    const secondaryInsuranceId = randomDataGenerator.generateRandomNumber();
    let procedure = '';
    let provider = '';
    let invoiceNumber = '';

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();

      const serviceProducts: ServiceProductList = loadProduct('professional-services');
      const product = serviceProducts.Service1;
      procedure = product.ProductName;
      provider = product.Provider;
    });

    await test.step('Go to Settings and Enable Drop to Paper option', async () => {
      await leftPanelPage.click_settings_button();
      await settingsPage.click_PMS_menu();
      await settingsPage.click_organization_tab();
      await page.waitForTimeout(1000);
      await organizationPageForPms.disableDropToPaper();
      await page.waitForTimeout(2000);
    });

    await test.step('Create new patient with address', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      
      // Create patient with address as specified in the steps
      const patientWithAddress = {
        ...patient,
        address: {
          street: '123 Test Street',
          city: 'Test City',
          state: 'CA',
          zipCode: '90210'
        }
      };
      await patientUiHelper.createPatientFromObject(patientWithAddress);
    });

    await test.step('Add Primary Insurance EnvTestPayer to patient', async () => {
      await patientViewPage.click_patient_tab_xIcon(patient.firstName + ' ' + patient.lastName);
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patient.firstName);
      await patientSearchPage.click_patientName_link_contains(patient.lastName + ', ' + patient.firstName);
      await patientViewPage.click_patientName_link(patient.firstName + ' ' + patient.lastName);
      await patientModalPage.click_insurance_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field(primaryInsuranceId);
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await page.waitForTimeout(1000);
    });

    await test.step('Add Secondary Insurance to patient', async () => {
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER88');
      await patientModalPage.select_classification_dropDown('Secondary');
      await patientModalPage.input_insuranceId_field(secondaryInsuranceId);
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_close_button();
    });

    await test.step('Create invoice with professional service and 100% Insurance responsibility', async () => {
      await patientViewPage.click_invoice_button();
      await page.waitForTimeout(2000);
      await invoicePage.clickAddProfessionalService();
      await page.waitForTimeout(2000);
      await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      await invoicePage.setInsuranceDx('ENV TESTPAYER (Primary)');
      await page.waitForTimeout(2000);
      await invoicePage.setInsuranceResponsibility('200'); // 100% Insurance responsibility

      // Add diagnosis codes as required
      await invoicePage.clickDiagnosisCodesModifiersLink();
      await diagnosisCodesModifiersModalPage.click_diagnosisCodeA_button();
      await diagnosisCodesModifiersModalPage.select_diagnosisCodeA_dropDown('A00.0 Cholera due to Vibrio cholerae 01, biovar cholerae');
      await diagnosisCodesModifiersModalPage.select_diagnosis_pointerA('A00.0');
      await diagnosisCodesModifiersModalPage.click_save_button();
      await page.waitForTimeout(2000);
    });

    await test.step('Post Invoice', async () => {
      await invoicePage.clickPost();
      await page.waitForTimeout(3000);
    });

    await test.step('Go to Claims page and select the generated claim', async () => {
      invoiceNumber = await invoicePage.getInvoiceNumber();
      const inNumber = 'IN' + invoiceNumber;
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await claimsTrackingPage.clickFirstClaimLink();
    });

    await test.step('Submit primary claim electronically', async () => {
      const sign = randomDataGenerator.generateRandomFirstName();
      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      });
      await claimsSummaryPage.setSigned(sign);
      await claimsSummaryPage.setSigned2(sign);
      await claimsSummaryPage.setDate(formattedDate);
      await claimsSummaryPage.clickSaveButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickSubmitButton();
      await claimsSummaryPage.clickElectronicallyOptionButton();
      await page.waitForTimeout(3000);
      await claimsSummaryPage.clickClaimConfirmationCloseButton();
      await page.waitForTimeout(2000);
    });

    await test.step('Wait for RA generation and click on RA link from claims page', async () => {
      // Wait for RA to be generated - may need to wait longer in real scenario
      await page.waitForTimeout(10000);
      
      // Navigate back to claims page to find RA link
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      await claimsTrackingPage.clickFiltersButton();
      const inNumber = 'IN' + invoiceNumber;
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await page.waitForTimeout(2000);
      
      // Click on RA link - this may need adjustment based on actual UI
      const raLink = page.locator('//a[contains(text(), "RA") or contains(@href, "remittance")]').first();
      await expect(raLink).toBeVisible({ timeout: 10000 });
      await raLink.click();
    });

    await test.step('Expand claim dropdown on RA and modify insurance payment', async () => {
      // Click dropdown to expand the claim details
      const expandDropdown = page.locator('//button[contains(@class, "dropdown") or contains(@aria-expanded, "false")]').first();
      if (await expandDropdown.isVisible()) {
        await expandDropdown.click();
        await page.waitForTimeout(2000);
      }
      
      // Find insurance payment field and get current value
      const insurancePaymentField = page.locator('//input[contains(@name, "insurancePayment") or contains(@placeholder, "Insurance Payment")]').first();
      await expect(insurancePaymentField).toBeVisible({ timeout: 5000 });
      
      const currentPayment = await insurancePaymentField.inputValue();
      const currentAmount = parseFloat(currentPayment || '200');
      const reducedAmount = currentAmount - 50; // Reduce by $50
      
      // Change insurance payment to less than the original amount
      await insurancePaymentField.fill(reducedAmount.toString());
    });

    await test.step('Put remaining amount in Transfer to Insurance field and select secondary insurance', async () => {
      // Put remaining $50 in Transfer to Insurance field
      const transferField = page.locator('//input[contains(@name, "transferToInsurance") or contains(@placeholder, "Transfer")]').first();
      await expect(transferField).toBeVisible({ timeout: 5000 });
      await transferField.fill('50.00');
      
      // Select the secondary insurance (ENV TESTPAYER88)
      const secondaryInsuranceDropdown = page.locator('//select[contains(@name, "secondaryInsurance") or contains(@name, "transferInsurance")]').first();
      if (await secondaryInsuranceDropdown.isVisible()) {
        await secondaryInsuranceDropdown.selectOption({ label: 'ENV TESTPAYER88' });
      }
      
      // Ensure all other fields are zero for balance
      const otherFields = page.locator('//input[contains(@name, "patientPayment") or contains(@name, "adjustment")]');
      const fieldCount = await otherFields.count();
      for (let i = 0; i < fieldCount; i++) {
        const field = otherFields.nth(i);
        if (await field.isVisible()) {
          await field.fill('0.00');
        }
      }
    });

    await test.step('Click Create Secondary Claim', async () => {
      const createSecondaryClaimButton = page.locator('//button[contains(text(), "Create Secondary Claim") or contains(text(), "Create Secondary")]').first();
      await expect(createSecondaryClaimButton).toBeVisible({ timeout: 10000 });
      await createSecondaryClaimButton.click();
      await page.waitForTimeout(3000);
      
      // Verify secondary claim creation success
      const successMessage = page.locator('text=Secondary claim created successfully');
      await expect(successMessage).toBeVisible({ timeout: 10000 });
    });

    await test.step('Navigate to secondary claim and submit electronically', async () => {
      // Navigate back to claims page to find the secondary claim
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      
      // Filter by patient name to find secondary claim
      await claimsTrackingPage.clickFiltersButton();
      const patientFilter = page.locator('//input[contains(@placeholder, "Patient Name") or contains(@name, "patientName")]').first();
      if (await patientFilter.isVisible()) {
        await patientFilter.fill(patient.firstName + ' ' + patient.lastName);
      }
      await claimsTrackingPage.clickApplyButton();
      await page.waitForTimeout(2000);
      
      // Look for secondary claim (should contain "Secondary" or "ENV TESTPAYER88")
      const secondaryClaimRow = page.locator('//tr[contains(., "Secondary") or contains(., "ENV TESTPAYER88")]').first();
      const secondaryClaimLink = secondaryClaimRow.locator('//a').first();
      await expect(secondaryClaimLink).toBeVisible({ timeout: 10000 });
      await secondaryClaimLink.click();
    });

    await test.step('Submit secondary claim electronically', async () => {
      const sign = randomDataGenerator.generateRandomFirstName();
      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      });
      await claimsSummaryPage.setSigned(sign);
      await claimsSummaryPage.setSigned2(sign);
      await claimsSummaryPage.setDate(formattedDate);
      await claimsSummaryPage.clickSaveButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickSubmitButton();
      await claimsSummaryPage.clickElectronicallyOptionButton();
      await page.waitForTimeout(3000);
      await claimsSummaryPage.clickClaimConfirmationCloseButton();
      await page.waitForTimeout(2000);
    });

    await test.step('Verify the secondary claim is submitted successfully', async () => {
      await claimsSummaryPage.clickClaimHistoryLabel();
      const locator = page.locator('//span[text()="ElectronicallySubmitted"]');
      const count = await locator.count();
      expect(count).toBeGreaterThan(0);
      
      // Additional verification for secondary claim
      const secondaryClaimIndicator = page.locator('text=Secondary');
      await expect(secondaryClaimIndicator).toBeVisible();
      
      // Verify insurance is ENV TESTPAYER88 (secondary)
      const secondaryInsurance = page.locator('text=ENV TESTPAYER88');
      await expect(secondaryInsurance).toBeVisible();
    });
  });
});
