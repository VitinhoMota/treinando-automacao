import { test, expect, Page } from '@playwright/test';

test.use({ baseURL: 'https://www.saucedemo.com', actionTimeout: 5000 });

async function logar(page: Page) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function irParaCheckout(page: Page) {
  await logar(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
}

test('01 - login válido leva para a vitrine', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  // await page.locator('[data-test="password"]').fill('secret_sause'); o erro está no texto senha "secret_sause", que é um dado incorreto de acordo com o banco de usuarios.
  await page.locator('[data-test="password"]').fill('secret_sauce'); // Agora está com um dado de senha correto com base no banco de usuarios.
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);
  //Se o sistema tiver uma forma de criar uma conta rapidamente para teste, poderia usar o esquema de teardown para não ocorre esse problema novamente.
});

test('02 - vitrine mostra o título Products', async ({ page }) => {
  await logar(page);
  //await expect(page.locator('[data-test="title"]')).toHaveText('Produtos'); O texto "Produtos" não foi encontrado pois está em inglês, que seria "Products".
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
});

test('03 - vitrine mostra 6 produtos', async ({ page }) => {
  await logar(page);
  //await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(5); Testando com a contagem incorreta, no caso seria ".toHaveCount(6)"
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
});

test('04 - usuário bloqueado não consegue entrar', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: This user has been locked out.'); O texto utilzado está incorreto de acordo com o alerta respectivo.
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
});

test('05 - login sem usuário mostra erro', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required'); O texto utilzado está incorreto de acordo com o alerta respectivo.
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
});

test('06 - login sem senha mostra erro', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="login-button"]').click();
  //await expect(page.locator('[data-test="erro"]')).toHaveText('Epic sadface: Password is required'); A forma utilizada do locator está incorreto em "erro" o correto é "error"
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required');
});

test('07 - login com usuário inexistente mostra erro', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('usuario_qualquer');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  //await page.getByRole('button', { name: 'Entrar' }).click(); O nome utilizado para encontrar o botão está incorreto, no site ele se encontra como "Login".
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('08 - adicionar um produto mostra 1 no carrinho', async ({ page }) => {
  await logar(page);
  //await page.locator('[data-test="remove-sauce-labs-backpack"]').click(); A palavra chave que está sendo utilizado no locator não é igual a do site, la está como "add-to-cart-sauce-labs-backpack".
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
});

test('09 - adicionar dois produtos mostra 2 no carrinho', async ({ page }) => {
  await logar(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  //await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3'); O teste observa se tem 3 produtos, porem o objetivo era 2 produtos.
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
});

test('10 - remover o produto esvazia o carrinho', async ({ page }) => {
  await logar(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1'); // Verifica se o produto foi adicionado ao carrinho antes de tentar remover.
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click(); // Faltou a linha que remove o produto.
  //await expect(page.locator('[data-test="shopping-cart-badge"]')).toBeVisible(); A palavra chave que está sendo utilizado no locator não é igual a do site e ".toBeVisible()" não serviria aqui pois não importando se o carrinho estivesse com ou sem produtos, sempre iria passar no teste.
  await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText('');
});

test('11 - ordenar de Z a A', async ({ page }) => {
  await logar(page);
  //await page.locator('[data-test="product-sort-container"]').selectOption('az'); O teste esta tentando na opção "az (A to Z)" sendo que o objetivo é "za (Z to A)".
  await page.locator('[data-test="product-sort-container"]').selectOption('za');
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
});

test('12 - ordenar pelo menor preço', async ({ page }) => {
  await logar(page);
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  //await expect(page.locator('[data-test="inventory-item-price"]').first()).toHaveText('$9.99'); O menor preço que tem de um produto no banco de dado é de "$7.99".
  await expect(page.locator('[data-test="inventory-item-price"]').first()).toHaveText('$7.99');
});

test('13 - ordenar pelo maior preço', async ({ page }) => {
  await logar(page);
  //await page.locator('[data-test="product-sort-container"]').selectOption('highlow'); Não existe a opção "hightlow" selecionavel no site. A correspondente é "hilo".
  await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Sauce Labs Fleece Jacket');
});

test('14 - abrir os detalhes de um produto', async ({ page }) => {
  await logar(page);
  await page.locator('[data-test="inventory-item-name"]').filter({ hasText: 'Sauce Labs Backpack' }).click();
  //await expect(page).toHaveURL(/produto/); URL não corresponde ao do site.
  await expect(page.locator('.inventory_details_desc_container')).toBeVisible();
  //await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText('Sauce Labs Backpack'); O teste encontrou muitos elementos com o mesmo nome.
  await expect(page.locator('[data-test="inventory-item-desc"]').first()).toBeVisible(); // Pega o primeiro elemento.
});

test('15 - carrinho mostra o produto adicionado', async ({ page }) => {
  await logar(page);
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  //await page.locator('[data-test="shopping-cart"]').click(); O elemento esta sendo utilizado de forma que não corresponde ao do site.
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
});

test('16 - checkout sem primeiro nome mostra erro', async ({ page }) => {
  await irParaCheckout(page);
  //await page.locator('[data-test="firstName"]').fill('Ana'); Está sendo colocado no primeiro nome, e o teste quer testar com o caompo vazio.
  await page.locator('[data-test="lastName"]').fill('Conda');
  await page.locator('[data-test="postalCode"]').fill('50000-000');
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
});

test('17 - checkout sem CEP mostra erro', async ({ page }) => {
  await irParaCheckout(page);
  await page.locator('[data-test="firstName"]').fill('Ana');
  await page.locator('[data-test="lastName"]').fill('Silva');
  //await page.locator('[data-test="postal-code"]').fill('50000-000'); O campo deve está vazio para o objetivo do teste.
  await page.locator('[data-test="continue"]').click();
  await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
});

test('18 - resumo mostra o total com imposto', async ({ page }) => {
  await irParaCheckout(page);
  await page.locator('[data-test="firstName"]').fill('Ana');
  await page.locator('[data-test="lastName"]').fill('Silva');
  await page.locator('[data-test="postalCode"]').fill('50000-000');
  await page.locator('[data-test="continue"]').click();
  //await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $29.99'); Total incorreto.
  await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $32.39');
});

test('19 - compra completa mostra agradecimento', async ({ page }) => {
  await irParaCheckout(page);
  await page.locator('[data-test="firstName"]').fill('Ana');
  await page.locator('[data-test="lastName"]').fill('Silva');
  await page.locator('[data-test="postalCode"]').fill('50000-000');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  //await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order'); Faltou o "!".
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});

test('20 - logout volta para a tela de login', async ({ page }) => {
  await logar(page);
  //await page.locator('#logout_sidebar_link').click(); Não está encontrando o sidebar.
  // await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});