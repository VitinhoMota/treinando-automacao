import { Page, Locator} from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly backpackImg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backpackImg = page.getByRole('img', { name: 'Sauce Labs Backpack' });
    };

    async acessarDetalhesDaMochila() {
        await this.backpackImg.click();
    };
};
