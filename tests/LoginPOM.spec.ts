import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { ComponenteMenu } from '../pages/componentes/menu';

test.describe('Funcionalidades de Acesso', () => { 
    test('Login com sucesso', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.abrir();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('Login com credenciais invalidas', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.abrir();
        await loginPage.login('locked_out_use', 'secret_sauc');
        await expect(loginPage.msgerro).toContainText('do not match');
    });

    test('Login bloqueado', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.abrir();
        await loginPage.login('locked_out_user', 'secret_sauce');
        await expect(loginPage.msgerro).toContainText('locked out');
    });

    test('Verificar se é possivel fazer logout', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const menu = new ComponenteMenu(page);

        await loginPage.abrir();
        await loginPage.login('standard_user', 'secret_sauce');
        
        await menu.fazerLogout();
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });
});
