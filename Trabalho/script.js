
async function  buscarLetra(){
    const artista = document.getElementById("artista").value;
    const musica = document.getElementById("musica").value;
    const resultado = document.getElementById("resultado");
    
    if (!artista || !musica) {
        resultado.innerHTML = "Preencha artista e música";
        return;
    }

        resultado.innerHTML = "Buscando...";

    try {    

    const resposta = await fetch(`https://api.lyrics.ovh/v1/${artista}/${musica}`);
    const dados = await resposta.json();

    if (dados.lyrics){
        resultado.innerHTML = dados.lyrics;
    } else {
        resultado.innerHTML = "Letra não encontrada.";
    }
} catch(erro) {
    resultado.innerHTML = "Erro ao buscar a letra";
    console.error(erro);
}

}

let clientes = [];

const form = document.getElementById("formCliente");
const tabela = document.getElementById("tabelaClientes");

const nome = document.getElementById("nome");
const email = document.getElementById("email");
const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");
const indiceEdicao = document.getElementById("indiceEdicao");

/*
function validarCampos() {
    let valido = true;
    const erros = document.querySelectorAll(".erro");

    erros.forEach(e => e.textContent ="");

    document.querySelectorAll("input").forEach(i => i.classList.remove("invalido"));

    if (nome.value.trim() === "") {
        mostrarErro(nome, "O Nome é Obrigatório");
        valido = false;
    }

    // validar email vai ser funcao 
    
    if (cep.value.trim() === "") {
        mostrarErro(cep, "O CEP é Obrigatório");
        valido = false;
    }

    return valido;

} */
/*
function mostrarErro(campo, mensagem) {
    campo.classList.add("invalido");
    campo.nextElementSibling.textContent = mensagem;
}
*/

function validarCampos() {
    
    if (nome.value.trim() === "") {
        alert("Preencha o nome!");
        nome.focus();
        return false;
    }
/*
    if (email.value.trim() === "") {
        alert("Preencha o email!");
        email.focus();
        return false;
    }
    
    if (!email.value.includes("@") && ( includes com || inclues com.br || includes gov)  ) {
        alert("E-mail inválido");
        email.focus();
        return false;
    }
*/
    if (!validaEmail(email.value)) {
        alert("Regex.....");
        return false;
    }

    if (cep.value.trim() === "") {
        alert("Preencha o CEP!");
        cep.focus();
        return false;
    }

    return true;

}

function validaEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


form.addEventListener("submit", function (e){
    e.preventDefault();

    /*
    if (validarCampos() === false) {
        return;
    }
    */

    if(!validarCampos()) return;

    const cliente = {
        nome: nome.value,
        email: email.value,
        cep: cep.value,
        rua: rua.value,
        bairro: bairro.value,
        cidade: cidade.value,
        estado: estado.value       
    };

    if (indiceEdicao.value === ""){
        clientes.push(cliente);
    } else {
        clientes[indiceEdicao.value] = cliente;
        indiceEdicao.value = "";
    }

    form.reset();
    atualizarTabela();

});

function atualizarTabela(){
    console.log(clientes);
    tabela.innerHTML = "";

    clientes.forEach((cliente, index) => {

        tabela.innerHTML += `
            <tr>
                <td>${cliente.nome}</td>
                <td>${cliente.email}</td>
                <td>${cliente.cidade}</td>
                <td>
                    <button onclick="editar(${index})">Editar</button>
                    <button onclick="excluir(${index})">Excluir</button>
                </td>
            </tr>
        `;
    });
}


function excluir(index) {
    clientes.splice(index, 1);
    atualizarTabela();
}

function editar(index) {

    const cliente = clientes[index];

    nome.value = cliente.nome;
    email.value = cliente.email;
    cep.value = cliente.cep;
    rua.value = cliente.rua;
    bairro.value = cliente.bairro;
    cidade.value = cliente.cidade;
    estado.value = cliente.estado;

    indiceEdicao.value = index;
}


cep.addEventListener("blur", function() {

    let cepLimpo = cep.value.replace(/\D/g, "");

    if (cepLimpo.length !== 8) return;

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then(response => response.json())
        .then(dados => {
            if(!dados.erro) {
                rua.value = dados.logradouro;
                bairro.value = dados.bairro;
                cidade.value = dados.localidade;
                estado.value = dados.uf;
            }
        })
        .catch(() => alert("Erro ao buscar o CEP"));
});

