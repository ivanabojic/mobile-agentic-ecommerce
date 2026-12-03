export class BaseScreen {
  constructor(screen) {
    this.screen = screen;
  }

  button(name) {
    return this.screen.getByRole('button', { name });
  }

  text(value) {
    return this.screen.getByText(value, { exact: true });
  }

  textfields() {
    return this.screen.getByRole('textfield');
  }
}
