import { BaseScreen } from './BaseScreen.js';
import { Header } from '../components/Header.js';

const addButtonIndexes = {
  'Smart Watch': 1,
  'Running Shoes': 2,
  'Sunglasses Classic': 5,
};

export class ProductsScreen extends BaseScreen {
  constructor(screen) {
    super(screen);
    this.header = new Header(screen);
  }

  async addProducts(products) {
    for (const product of products) {
      const index = addButtonIndexes[product.name];
      if (index === undefined) {
        throw new Error(`No ADD button index is configured for "${product.name}"`);
      }
      await this.screen.getByRole('button', { name: 'ADD' }).nth(index).tap();
    }
  }

  async openCart() {
    await this.header.openCart();
  }
}
