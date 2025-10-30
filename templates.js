// Templates das páginas
const Templates = {
    home: `
        <h2>Bem-vindo à SPA</h2>
        <img src="imagens/logo.png" alt="Logo da Aplicação" style="display:block; margin:0 auto; max-width:200px;">
        <p>Esta é a página inicial da aplicação. Clique no menu acima para navegar.</p>
    `,
    form: `
        <h2>Formulário de Contato</h2>
        <form id="contactForm">
            <label for="name">Nome:</label>
            <input type="text" id="name" name="name" required>
            <span class="error" id="nameError"></span>
            <br><br>

            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
            <span class="error" id="emailError"></span>
            <br><br>

            <button type="submit">Enviar</button>
        </form>
        <div id="formMessage"></div>
    `
};
