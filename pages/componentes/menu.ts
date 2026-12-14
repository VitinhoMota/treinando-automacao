import { Page, Locator } from '@playwright/test';

export class ComponenteMenu {
    readonly page: Page;
    readonly botaoAbrirMenu: Locator;
    readonly linkAbout: Locator;
    readonly linkLogout: Locator;

    constructor(page: Page) {
        this.page = page;
        this.botaoAbrirMenu = page.getByRole('button', { name: 'Open Menu' });
        this.linkAbout = page.getByRole('link', { name: 'About' });
        this.linkLogout = page.getByRole('button', { name: 'Logout' });
    };

    async abrirMenu() {
        await this.botaoAbrirMenu.click();
    };

    async irParaAbout() {
        await this.abrirMenu();
        await this.linkAbout.waitFor({ state: 'visible' });
        await this.linkAbout.click();
    };

    async fazerLogout() {
        await this.abrirMenu();
        await this.linkAbout.waitFor({ state: 'visible' });
        await this.linkLogout.click();
    };
};
