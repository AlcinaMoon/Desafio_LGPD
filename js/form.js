// class contato
class contato {
    constructor(nome, sobrenome, email, cpf, telefone, contatoPref) {
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contatoPref = contatoPref;
    }
}

// Função para exibir 
function showModal(nomeUsuario) {
    const modal = document.getElementById('agradecimentoModal');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalParagrafo = modal.querySelector('p');
    const modalButton = modal.querySelector('button');

    modalTitulo.style.color = '#00305e'; 
    modalButton.style.backgroundColor = '#00305e';

    modalTitulo.textContent = `Obrigada por nos contatar, ${nomeUsuario}!`;
    modalParagrafo.textContent = "Seus dados foram recebidos com sucesso. Em breve entraremos em contato.";
    modal.style.display = 'flex'; 
}

// Função para exibir uma mensagem de erro
function showErrorModal(mensagem) {
    const modal = document.getElementById('agradecimentoModal');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalParagrafo = modal.querySelector('p');
    const modalButton = modal.querySelector('button');

    modalTitulo.style.color = '#ff0000'; // Vermelho para erro
    modalButton.style.backgroundColor = '#ff0000'; // Botão vermelho

    modalTitulo.textContent = `Atenção!`;
    modalParagrafo.textContent = mensagem;
    modal.style.display = 'flex'; 
}


// Função para esconder
function hideModal() {
    const modal = document.getElementById('agradecimentoModal');
    modal.style.display = 'none';
}

function Post(form) {
    event.preventDefault(); 

    const nome = form.elements.namedItem("nome").value.trim();
    const sobrenome = form.elements.namedItem("sobrenome").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const cpf = form.elements.namedItem("cpf").value.trim();
    const telefone = form.elements.namedItem("telefone").value.trim();
    const contatoPrefValue = form.elements.namedItem("contato").value;
    const termos = form.elements.namedItem("termos").checked;
    const novidades = form.elements.namedItem("novidades").checked; // opcional

    // --- Validações ---
    if (!nome || !sobrenome || !email || !cpf || !telefone) {
        showErrorModal("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    if (contatoPrefValue === "") {
        showErrorModal("Por favor, selecione uma opção de contato (TELEFONE ou E-MAIL).");
        return;
    }

    if (!termos) {
        showErrorModal("É necessário aceitar os Termos e Condições para continuar.");
        return;
    }

    // Se passou por todas as validações
    let dadosContato = new contato(
        nome, sobrenome, email, cpf, telefone, contatoPrefValue
    );

    // Armazena também se quer receber novidades (mesmo não sendo obrigatório)
    dadosContato.novidades = novidades;

    console.log("Dados do formulário armazenados:", dadosContato);
    showModal(dadosContato.nome);
}

window.Post = Post;
window.showModal = showModal;
window.hideModal = hideModal;
window.showErrorModal = showErrorModal;