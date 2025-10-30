// Função para validar o formulário
function validateForm() {
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // impede envio padrão

        // Limpa mensagens anteriores
        nameError.textContent = '';
        emailError.textContent = '';
        formMessage.textContent = '';

        let valid = true;

        // Validação do nome
        if (name.value.trim() === '') {
            nameError.textContent = 'O nome é obrigatório.';
            valid = false;
        }

        // Validação do email
        if (!email.value.includes('@') || !email.value.includes('.')) {
            emailError.textContent = 'Email inválido.';
            valid = false;
        }

        // Se estiver válido
        if (valid) {
            formMessage.textContent = 'Formulário enviado com sucesso!';
            formMessage.style.color = 'green';

            // Salva dados no localStorage
            localStorage.setItem('dadosFormulario', JSON.stringify({
                nome: name.value,
                email: email.value
            }));

            form.reset();
        }
    });
}
