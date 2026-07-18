import  { test, expect }  from '@playwright/test'

test('Fluxo de compra manual - Script simples', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/')
  await page.locator('[data-test="username"]').fill('standard_user')
  await page.locator('[data-test="password"]').fill('secret_sauce')
  await page.locator('[data-test="login-button"]').click()
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
  await page.locator('#add-to-cart-sauce-labs-bike-light').click()
  await page.locator('[data-test="shopping-cart-link"]').click()
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html')
  await page.locator('#checkout').click()
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html')
  await page.locator('[data-test="firstName"]').fill('Klinsmann')
  await page.locator('[data-test="lastName"]').fill('Sousa')
   await page.locator('[data-test="postalCode"]').fill('3456789')
  await page.locator('[data-test="continue"]').click()
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html')
  await page.locator('[data-test="finish"]').click()
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html')

})