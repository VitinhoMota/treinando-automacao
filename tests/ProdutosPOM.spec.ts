import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { ProductsPage } from '../pages/produtospage';
import { CartPage } from '../pages/cartpage';
import { ComponenteMenu } from '../pages/componentes/menu';

test.describe('Funcionalidades de Produtos e Navegação', () => {    
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.abrir();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('Verificar se é possivel acessar o produto Sauce Labs Backpack', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.acessarDetalhesDaMochila();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');
    });

    test('Verificar se o carrinho de compras vazio esta acessivel', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.abrirCarrinho();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    });

    test('Verificar se é possivel acessar a pagina about', async ({ page }) => {
        const menu = new ComponenteMenu(page);
        await menu.irParaAbout();
        await expect(page).toHaveURL('https://saucelabs.com');
    });
});
