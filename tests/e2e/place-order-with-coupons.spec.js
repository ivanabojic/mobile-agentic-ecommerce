import { test, expect } from '../../src/fixtures/test.js';
import users from '../../src/data/users.json' with { type: 'json' };
import products from '../../src/data/products.json' with { type: 'json' };
import coupons from '../../src/data/coupons.json' with { type: 'json' };
import { formatPrice } from '../../src/utils/price.js';

test('places an order with three products and a coupon', async ({
  screen,
  registrationScreen,
  welcomeScreen,
  productsScreen,
  cartScreen,
  checkoutScreen,
}) => {
  const user = users.valerie;
  const couponCode = 'QA20';
  const coupon = coupons[couponCode];
  const subtotal = products.reduce((sum, product) => sum + product.price, 0);

  await registrationScreen.register(user);
  await expect(
    screen.getByText(/Welcome Valerie! \(Female, Canada\)\s*Interests: Fashion/i),
  ).toBeVisible();

  await welcomeScreen.shopNow();
  await expect(screen.getByText(/Hi Valerie,\s*happy shopping!/i)).toBeVisible();
  await productsScreen.addProducts(products);
  await productsScreen.openCart();

  await cartScreen.expectProducts(products, expect);
  await cartScreen.expectTotal(subtotal, expect);
  await cartScreen.proceedToCheckout();

  await checkoutScreen.expectOrderSummary(products, subtotal, expect);
  await checkoutScreen.applyCoupon(user, couponCode, expect);
  await expect(screen.getByText('Coupon applied: 20% off', { exact: true })).toBeVisible();
  await expect(
    screen.getByText(`Grand Total: ${formatPrice(coupon.expectedTotal)}`, { exact: true }),
  ).toBeVisible();

  await checkoutScreen.placeOrder();
  await expect(screen.getByText('Order Placed Successfully!', { exact: true })).toBeVisible();
  await expect(screen.getByText(/QA-[A-Z0-9]{8}/)).toBeVisible();
  await expect(
    screen.getByText(`Amount Paid: ${formatPrice(coupon.expectedTotal)}`, { exact: false }),
  ).toBeVisible();
});
