import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly botaoCarrinho: Locator;

    constructor(page: Page) {
        this.page = page;
        this.botaoCarrinho = page.getByRole("button", {name: "Cart, empty"});
    };

    async abrirCarrinho() {
        await this.botaoCarrinho.click();
    };
};
