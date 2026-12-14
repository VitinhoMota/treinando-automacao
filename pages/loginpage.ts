import {Page, Locator} from '@playwright/test';

export class LoginPage{
    readonly page: Page;
    readonly campousuario: Locator;
    readonly camposenha: Locator;
    readonly botaoentrar: Locator;
    readonly msgerro: Locator;

    constructor(page: Page){
        this.page = page;
        this.campousuario = page.getByPlaceholder('Username');
        this.camposenha = page.getByPlaceholder('Password');
        this.botaoentrar = page.getByRole('button', {name: 'Login'});
        this.msgerro = page.getByRole('alert');
    };

    async abrir(){
        await this.page.goto('https://www.saucedemo.com/');
    };

    async login(usuario: string, senha: string){
        await this.campousuario.fill(usuario);
        await this.camposenha.fill(senha);
        await this.botaoentrar.click();
    };    
};
