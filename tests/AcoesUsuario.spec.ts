import {test, expect, Page} from '@playwright/test';

async function login(page: Page, username: string, password: string) {
    await page.goto("https://locatorlab-testes.vercel.app/login");
    await expect(page).toHaveURL("https://locatorlab-testes.vercel.app/login") // Usado a URL de acesso ao site pois antes de tudo tem que está nela para iniciar
    await page.getByPlaceholder("voce@exemplo.com").fill(username);
    await expect(page.getByPlaceholder("voce@exemplo.com")).toHaveValue(username); // Usado toHaveValue pois valida o conteúdo que acabou de ser preenchido em um campo de formulário
    await page.getByPlaceholder("Sua senha").fill(password);
    await expect(page.getByPlaceholder("Sua senha")).toHaveValue(password); // Usado toHaveValue pois valida o conteúdo que acabou de ser preenchido em um campo de formulário
    await page.getByRole("button", { name: "Entrar" }).click();
};
    
test.describe("Fill e Click", () => {
    test("login com credenciais validas", async ({ page }) => {
            await login(page, "jvmg2026@yahool.com", "pato1234");
            await expect(page.getByText(/Login realizado com sucesso/i)).toBeVisible(); // Usado toBeVisible pois ao logar com sucesso aparece uma menssagem de texto
    });
});

test.describe("Submit", () => {
    test.beforeEach(async ({page}) => {
        await login(page, "jvmg2026@yahool.com", "pato1234");
        await expect(page.getByText(/Login realizado com sucesso/i)).toBeVisible(); // Usado toBeVisible pois ao logar com sucesso aparece uma menssagem de texto
    });
    test("Cria uma tarefa", async({page}) => {
        await page.getByTestId('nav-link-tasks').click();
        await expect(page).toHaveURL('https://locatorlab-testes.vercel.app/tasks'); // Usado a URL de acesso ao site pois antes de tudo tem que está nela para iniciar
        await page.getByTestId('task-create-button').click();
        await expect(page.getByText(/Preencha os dados para criar uma tarefa./i)).toBeVisible(); // Usado toBeVisible para certificar que o modal ou seção de cadastro de tarefa foi exibido na tela
        await page.getByPlaceholder("Ex.: Estudar seletores CSS").fill("Tarefa teste");
        await expect(page.getByPlaceholder("Ex.: Estudar seletores CSS")).toHaveValue("Tarefa teste"); // Usado toHaveValue pois valida o conteúdo que acabou de ser preenchido em um campo de formulário
        await page.getByPlaceholder("Detalhes da tarefa").fill("Testando...");
        await expect(page.getByPlaceholder("Detalhes da tarefa")).toHaveValue("Testando..."); // Usado toHaveValue pois valida o conteúdo que acabou de ser preenchido em um campo de formulário
        await page.getByTestId('task-due-date-input').fill('2026-12-25');
        await expect(page.getByTestId('task-due-date-input')).toHaveValue("2026-12-25"); // Usado toHaveValue pois valida se a data foi preenchida corretamente no campo de entrada
        await page.getByRole("button", {name: "Criar tarefa"}).click();
        await expect(page.getByText(/Tarefa criada com sucesso./i)).toBeVisible(); // Usado toBeVisible pois valida se o alerta ou texto de sucesso de criação apareceu para o usuário
    });
});

test.describe("Upload", () => {
    test.beforeEach(async ({page}) => {
        await login(page, "jvmg2026@yahool.com", "pato1234");
    });
    test("Adiciona uma foto de perfil", async({page}) => {
        await page.getByTestId('user-menu-name').click(); // Botao que abre mais opções de botões
        await expect(page.getByTestId('user-menu-profile')).toBeVisible(); // Usado toBeVisible para garantir que o menu dropdown abriu e a opção de perfil ficou visível
        await page.getByTestId('user-menu-profile').click();
        await expect(page).toHaveURL("https://locatorlab-testes.vercel.app/profile"); // Usado toHaveURL para confirmar o redirecionamento correto para a página de perfil do usuário
        await page.getByTestId('profile-avatar-input').setInputFiles('C:\\Users\\Aluno\\Documents\\JoaoV\\images.jpg');
        await expect(page.getByTestId('profile-avatar-input')).toHaveValue(/images\.jpg$/); // Usado toHaveValue com expressão regular para checar se o input de arquivo recebeu a imagem selecionada
        await page.getByRole("button", {name: "Enviar imagem"}).click();
        await expect(page.getByText(/Avatar atualizado com sucesso./i)).toBeVisible(); // Usado toBeVisible pois ao enviar a imagem com sucesso uma mensagem de confirmação deve aparecer na tela
    });
});
