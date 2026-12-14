import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { SidebarComponent } from '../pages/componentes/sidebar';

test.describe('Testes de Autenticação e Acesso', () => {
    test('Deve realizar login com usuário válido', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navegar();
        await loginPage.executarLogin('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/.*inventory.html/);
    });

    test('Deve exibir erro com dados incorretos', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navegar();
        await loginPage.executarLogin('locked_out_use', 'secret_sauc');
        await expect(loginPage.errorMessage).toContainText('Username and password do not match');
    });

    test('Deve barrar usuário bloqueado', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navegar();
        await loginPage.executarLogin('locked_out_user', 'secret_sauce');
        await expect(loginPage.errorMessage).toContainText('this user has been locked out');
    });

    test('Deve permitir a saída do sistema (logout)', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const navMenu = new SidebarComponent(page);

        await loginPage.navegar();
        await loginPage.executarLogin('standard_user', 'secret_sauce');
        
        await navMenu.deslogar();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
});