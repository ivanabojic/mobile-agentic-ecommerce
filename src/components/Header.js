import { CartBadge } from './CartBadge.js';

export class Header {
  constructor(screen) {
    this.cartBadge = new CartBadge(screen);
  }

  async openCart() {
    await this.cartBadge.open();
  }
}
