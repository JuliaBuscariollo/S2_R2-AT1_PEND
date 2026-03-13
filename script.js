let input = document.getElementById("textoItem");
let botao = document.getElementById("btnAdicionar");
let lista = document.getElementById("lista");

botao.addEventListener("click", function(){

    let texto = input.value;

    if(texto === ""){
        alert("Digite um item");
        return;
    }

    let novoItem = document.createElement("li");

    novoItem.textContent = texto;

    lista.appendChild(novoItem);

    input.value = "";

});