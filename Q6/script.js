const tituloImagem = document.getElementById("imagemTitulo");
const imagemUrl = document.getElementById("imagemUrl");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const galeria = document.getElementById("galeria");

botaoAdicionar.addEventListener("click", function () {

    const titulo = tituloImagem.value;
    const url = imagemUrl.value;
    const itens = document.createElement("div");

    itens.classList.add("itens");

    itens.innerHTML = `<h2>${titulo}</h2> 
    <img src="${url}">`;

    itens.addEventListener("click", function () {
        itens.remove();

    });

    galeria.appendChild(itens);
    tituloImagem.value = "";
    imagemUrl.value = "";

});