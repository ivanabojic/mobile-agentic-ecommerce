export class CartBadge {
  constructor(screen) {
    this.screen = screen;
  }

  async open() {
    await this.screen.getByText('Cart', { exact: true }).tap();
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}
