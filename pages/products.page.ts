import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly backpackLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backpackLink = page.locator('[data-test="item-4-title-link"]');
    };

    async selecionarMochila() {
        await this.backpackLink.click();
    };
};