import { test as base, expect } from '@mobilewright/test';
import { RegistrationScreen } from '../screens/RegistrationScreen.js';
import { WelcomeScreen } from '../screens/WelcomeScreen.js';
import { ProductsScreen } from '../screens/ProductsScreen.js';
import { CartScreen } from '../screens/CartScreen.js';
import { CheckoutScreen } from '../screens/CheckoutScreen.js';

export const test = base.extend({
  registrationScreen: async ({ screen }, use) => {
    await use(new RegistrationScreen(screen));
  },
  welcomeScreen: async ({ screen }, use) => {
    await use(new WelcomeScreen(screen));
  },
  productsScreen: async ({ screen }, use) => {
    await use(new ProductsScreen(screen));
  },
  cartScreen: async ({ screen }, use) => {
    await use(new CartScreen(screen));
  },
  checkoutScreen: async ({ screen }, use) => {
    await use(new CheckoutScreen(screen));
  },
});

export { expect };
