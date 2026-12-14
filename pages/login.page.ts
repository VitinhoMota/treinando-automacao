import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly submitBtn: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]'); // Seletor otimizado
        this.passwordInput = page.locator('[data-test="password"]');
        this.submitBtn = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    };

    async navegar() {
        await this.page.goto('https://www.saucedemo.com/');
    };

    async executarLogin(user: string, pass: string) {
        await this.usernameInput.fill(user);
        await this.passwordInput.fill(pass);
        await this.submitBtn.click();
    };
};