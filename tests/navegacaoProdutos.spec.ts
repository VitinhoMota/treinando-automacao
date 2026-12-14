import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';
import { CartPage } from '../pages/cart.page';
import { SidebarComponent } from '../pages/componentes/sidebar';

test.describe('Validação de Catálogo e Menus', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navegar();
        await loginPage.executarLogin('standard_user', 'secret_sauce');
    });

    test('Deve abrir a tela de detalhes da mochila com sucesso', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.selecionarMochila();
        await expect(page).toHaveURL(/.*inventory-item.html\?id=4/);
    });

    test('Deve acessar a tela do carrinho sem itens', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.irParaOCarrinho();
        await expect(page).toHaveURL(/.*cart.html/);
    });

    test('Deve redirecionar para o portal institucional ao clicar em About', async ({ page }) => {
        const menuLateral = new SidebarComponent(page);
        await menuLateral.navegarParaAbout();
        await expect(page).toHaveURL('https://saucelabs.com');
    });
});
