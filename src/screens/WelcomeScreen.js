import { BaseScreen } from './BaseScreen.js';

export class WelcomeScreen extends BaseScreen {
  async shopNow() {
    await this.button('SHOP NOW').tap();
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}
