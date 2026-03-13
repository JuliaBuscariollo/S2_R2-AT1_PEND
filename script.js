// Pegando os elementos do HTML
let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let listaTarefas = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

// Evento ao clicar no botão
btnAdicionar.addEventListener("click", function () {

    let textoTarefa = inputTarefa.value;

    // Verificar se está vazio
    if (textoTarefa === "") {

        mensagem.innerText = "Presta Atenção! Você deixou aqui em branco";
        mensagem.className = "text-danger fw-bold";

        return;
    }

    // Criar elemento <li>
    let novaTarefa = document.createElement("li");


    novaTarefa.innerText = textoTarefa;

    // Adicionar classe do bootstrap
    novaTarefa.className = "list-group-item";

    
    listaTarefas.appendChild(novaTarefa);

    // Limpar input
    inputTarefa.value = "";

    mensagem.innerText = "Meu deus! Mais uma tarefa pra Ju?";
    mensagem.className = "text-success fw-bold";

});