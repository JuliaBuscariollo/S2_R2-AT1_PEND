let nomeCompleto = document.getElementById("NomeCompleto");
let btnEnviar = document.querySelector("#btnEnviar");
let mensagem = document.getElementById("mensagem");

btnEnviar.addEventListener ("click", () => {

    let nomeEnviado = nomeCompleto.value

    mensagem.innerHTML = `Olá, ${nomeEnviado}! Seja bem vindo(a).`;
});