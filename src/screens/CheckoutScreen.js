import { BaseScreen } from './BaseScreen.js';
import { formatPrice } from '../utils/price.js';

export class CheckoutScreen extends BaseScreen {
  async expectOrderSummary(products, total, expect) {
    for (const product of products) {
      await expect(this.screen.getByText(product.name, { exact: false })).toBeVisible();
    }
    await expect(this.text(`Grand Total: ${formatPrice(total)}`)).toBeVisible();
  }

  async applyCoupon(user, couponCode, expect) {
    const textfields = this.textfields();
    await textfields.nth(0).fill(user.address);
    await textfields.nth(1).fill(user.city);
    await this.screen.getByRole('combobox').nth(0).tap();
    await new Promise((resolve) => setTimeout(resolve, 800));
    await this.text('Credit Card').tap();
    const couponField = textfields.nth(2);
    await couponField.fill(couponCode);
    await expect(couponField).toHaveValue(couponCode);
    await this.button('APPLY').tap();
  }

  async placeOrder() {
    await this.screen.getByRole('button', { name: /place order/i }).tap();
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}
