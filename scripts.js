const form = document.getElementById('userForm');
const cepInput = document.getElementById('cep');

// Função para buscar endereço pelo CEP usando Fetch API
async function buscarEndereco(cep) {
    if (cep.length !== 8) return; // Garantir que o CEP tenha 8 dígitos

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }

        document.getElementById('logradouro').value = data.logradouro;
        document.getElementById('bairro').value = data.bairro;
        document.getElementById('cidade').value = data.localidade;
        document.getElementById('estado').value = data.uf;
    } catch (error) {
        console.error("Erro ao buscar o CEP:", error);
    }
}

// Evento ao digitar no campo CEP
cepInput.addEventListener('input', (e) => {
    const cep = e.target.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    if (cep.length === 8) {
        buscarEndereco(cep);
    }
});

// Salvar dados no localStorage ao enviar o formulário
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const userData = {
        nome: form.nome.value,
        email: form.email.value,
        cep: form.cep.value,
        logradouro: form.logradouro.value,
        bairro: form.bairro.value,
        cidade: form.cidade.value,
        estado: form.estado.value
    };

    localStorage.setItem('userData', JSON.stringify(userData));
    alert("Dados salvos com sucesso!");
});

// Restaurar dados do localStorage ao carregar a página
window.addEventListener('load', () => {
    const savedData = JSON.parse(localStorage.getItem('userData'));
    if (savedData) {
        form.nome.value = savedData.nome;
        form.email.value = savedData.email;
        form.cep.value = savedData.cep;
        form.logradouro.value = savedData.logradouro;
        form.bairro.value = savedData.bairro;
        form.cidade.value = savedData.cidade;
        form.estado.value = savedData.estado;
    }
});
