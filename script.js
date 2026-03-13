// Pegando os elementos do HTML
let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let listaTarefas = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

// Evento ao clicar no botão
btnAdicionar.addEventListener("click", function () {

    let textoTarefa = inputTarefa.value.trim();

    // Verificar se está vazio
    if (textoTarefa === "") {

        mensagem.innerText = "Presta Atenção! Você deixou aqui em branco";
        mensagem.className = "text-danger fw-bold";
        return;
    }

    // Criar elemento <li>
    let novaTarefa = document.createElement("li");
    novaTarefa.className = "list-group-item d-flex justify-content-between align-items-center";

    // Criar texto da tarefa
    let texto = document.createElement("span");
    texto.innerText = textoTarefa;

    // Criar botão remover
    let btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    // Evento para remover tarefa
    btnRemover.addEventListener("click", function () {
        novaTarefa.remove();
    });

    // Colocar texto e botão dentro do <li>
    novaTarefa.appendChild(texto);
    novaTarefa.appendChild(btnRemover);

    // Adicionar na lista
    listaTarefas.appendChild(novaTarefa);

    // Limpar input
    inputTarefa.value = "";

    mensagem.innerText = "Meu deus! Mais uma tarefa pra Ju?";
    mensagem.className = "text-success fw-bold";

});