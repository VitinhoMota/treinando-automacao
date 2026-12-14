import {test, expect} from '@playwright/test';

test("Acessar página de login", async({ page }) => {
    await page.goto("https://moodle.aponti.org.br/");
    await page.getByRole('link', {name: 'Acessar'}).first().click();
    await expect(page).toHaveURL("https://moodle.aponti.org.br/login/index.php");
});

test("Login com credenciais invalidas", async({ page }) => {
    await page.goto("https://moodle.aponti.org.br/login/index.php");
    //await page.getByPlaceholder('CPF').fill('123');
    //await page.getByPlaceholder('Senha').fill('123');
    //await page.getByRole("button", { name: "Acessar" }).first().click();
    //const alertaErro = page.locator('.alert alert-danger');
    //await expect(alertaErro).toHaveText('Nome de usuário ou senha errados. Por favor tente outra vez.');
})
