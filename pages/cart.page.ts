import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly shoppingCartIcon: Locator;

    constructor(page: Page) {
        this.page = page;
        this.shoppingCartIcon = page.locator('[data-test="shopping-cart-link"]');
    };

    async irParaOCarrinho() {
        await this.shoppingCartIcon.click();
    };
};