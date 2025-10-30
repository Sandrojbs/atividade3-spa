// Elemento principal
const app = document.getElementById('app');

// Função para carregar a página
function loadPage(page) {
    app.innerHTML = Templates[page] || '<p>Página não encontrada.</p>';

    // Se for página de formulário, ativa validação
    if (page === 'form') {
        validateForm();
    }
}

// Eventos do menu
document.querySelectorAll('nav button').forEach(button => {
    button.addEventListener('click', () => {
        const page = button.getAttribute('data-page');
        loadPage(page);
    });
});

// Carrega página inicial
loadPage('home');
