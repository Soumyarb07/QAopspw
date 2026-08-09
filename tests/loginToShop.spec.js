const { test, expect } = require('@playwright/test');
const { Pommanager } = require('../pageobject/Pommanager');

test('login and navigate to shop', async ({ page }) => {
  const login = new Pommanager(page).getLoginpage();
  await login.goto();

  await login.login('rahulshettyacademy', 'Learning@830$3mK2');
  await login.acceptTerms();
  await expect(await login.isTermsChecked()).toBe(true);

  await login.submit();
  
  // Try to accept popup, but don't fail if it doesn't appear
  try {
    const okBtn = page.locator('#okayBtn');
    if (await okBtn.count() > 0) {
      await okBtn.waitFor({ state: 'visible', timeout: 3000 });
      await okBtn.click();
    }
  } catch (error) {
    console.log('Popup did not appear or could not be clicked; continuing...');
  }

  await login.waitForShopPage();
  await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');
});
