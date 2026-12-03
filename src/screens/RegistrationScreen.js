import { BaseScreen } from './BaseScreen.js';

export class RegistrationScreen extends BaseScreen {
  async register(user) {
    const textfields = this.textfields();
    await textfields.nth(0).fill(user.name);
    await textfields.nth(1).fill(user.email);
    await textfields.nth(2).fill(user.phone);
    await this.screen.getByRole('combobox').nth(0).tap();
    await new Promise((resolve) => setTimeout(resolve, 800));
    await this.text(user.country).tap();
    await this.screen.getByRole('radio', { name: user.gender }).tap();
    await this.screen.getByRole('checkbox', { name: user.interest }).tap();
    await this.button('SUBMIT').tap();
  }
}
