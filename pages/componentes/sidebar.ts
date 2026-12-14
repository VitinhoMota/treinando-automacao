import { Page, Locator } from '@playwright/test';

export class SidebarComponent {
    readonly page: Page;
    readonly menuButton: Locator;
    readonly aboutButton: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.menuButton = page.getByRole('button', { name: 'Open Menu' });
        this.aboutButton = page.locator('[data-test="about-sidebar-link"]');
        this.logoutButton = page.locator('[data-test="logout-sidebar-link"]');
    };

    async exibirMenu() {
        await this.menuButton.click();
    };

    async navegarParaAbout() {
        await this.exibirMenu();
        await this.aboutButton.click();
    };

    async deslogar() {
        await this.exibirMenu();
        await this.logoutButton.click();
    };
};