// Pegando os elementos do HTML
let inputTarefa = document.getElementById("inputTarefa");
let btnAdicionar = document.getElementById("btnAdicionar");
let listaTarefas = document.getElementById("listaTarefas");
let mensagem = document.getElementById("mensagem");

// Evento ao clicar no botão
btnAdicionar.addEventListener("click", function () {

    let textoTarefa = inputTarefa.value;

    if (textoTarefa === "") {
        mensagem.innerText = "Presta Atenção! Você deixou aqui em branco";
        mensagem.className = "text-danger fw-bold";
        return;
    }

    // Criar <li>
    let novaTarefa = document.createElement("li");
    novaTarefa.className = "list-group-item d-flex justify-content-between align-items-center";

    // Container para checkbox e texto
    let container = document.createElement("div");
    container.className = "form-check";

    // Criar checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    // Criar texto
    let texto = document.createElement("span");
    texto.innerText = textoTarefa;

    //marca como concluída
    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            texto.style.textDecoration = "line-through";
            texto.style.color = "purple";
        } else {
            texto.style.textDecoration = "none";
            texto.style.color = "purple";
        }

    });

    //botão remover
    let btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.style.backgroundColor = "purple";
    btnRemover.style.color = "white";
     btnRemover.style.borderRadius = "10px";
      btnRemover.style.borderColor = "purple";
    // btnRemover.className = "btn btn-danger btn-sm";

    btnRemover.addEventListener("click", function () {
        novaTarefa.remove();
    });
    

    // Montar estrutura
    container.appendChild(checkbox);
    container.appendChild(texto);

    novaTarefa.appendChild(container);
    novaTarefa.appendChild(btnRemover);

    listaTarefas.appendChild(novaTarefa);

    inputTarefa.value = "";

    mensagem.innerText = "Meu deus! Mais uma tarefa pra Ju?";
    mensagem.className = "text-success fw-bold";
});