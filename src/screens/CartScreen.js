import { BaseScreen } from './BaseScreen.js';
import { formatPrice } from '../utils/price.js';

export class CartScreen extends BaseScreen {
  async expectProducts(products, expect) {
    for (const product of products) {
      await expect(this.text(product.name)).toBeVisible();
    }
  }

  async expectTotal(amount, expect) {
    await expect(this.text(`Total: ${formatPrice(amount)}`)).toBeVisible();
  }

  async proceedToCheckout() {
    await this.button('PROCEED TO CHECKOUT').tap();
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}
