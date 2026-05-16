const inputPergunta = document.getElementById("inputPergunta");
const inputOpcao1 = document.getElementById("inputOpcao1");
const inputOpcao2 = document.getElementById("inputOpcao2");
const inputOpcao3 = document.getElementById("inputOpcao3");
const checkboxOpcao1 = document.getElementById("checkboxOpcao1");
const checkboxOpcao2 = document.getElementById("checkboxOpcao2");
const checkboxOpcao3 = document.getElementById("checkboxOpcao3");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaPerguntas = document.getElementById("listaPerguntas");
const mensagemErro = document.getElementById("mensagemErro");

botaoAdicionar.addEventListener("click", function () {

    const quantidadeMarcada =
        Number(checkboxOpcao1.checked) +
        Number(checkboxOpcao2.checked) +
        Number(checkboxOpcao3.checked);

    if (quantidadeMarcada !== 1) {

        mensagemErro.innerText =
            "Marque apenas uma opção correta.";

        return;
    }

    mensagemErro.innerText = "";

    const textoPergunta =
        inputPergunta.value;

    const listaOpcoes = [
        inputOpcao1.value,
        inputOpcao2.value,
        inputOpcao3.value
    ];

    let respostaCorreta = "";

    if (checkboxOpcao1.checked) {
        respostaCorreta = inputOpcao1.value;
    }

    if (checkboxOpcao2.checked) {
        respostaCorreta = inputOpcao2.value;
    }

    if (checkboxOpcao3.checked) {
        respostaCorreta = inputOpcao3.value;
    }

    const cardPergunta = document.createElement("div");

    cardPergunta.classList.add("cardPergunta");

    const tituloPergunta = document.createElement("h2");

    tituloPergunta.innerText = textoPergunta;

    const selectResposta = document.createElement("select");

    const opcaoPadrao = document.createElement("option");

    opcaoPadrao.innerText = "Escolha uma opção";
    opcaoPadrao.selected = true;
    opcaoPadrao.disabled = true;
    selectResposta.appendChild(opcaoPadrao);

    for (let textoOpcao of listaOpcoes) {

        const option =
            document.createElement("option");

        option.innerText = textoOpcao;

        selectResposta.appendChild(option);

    }

    selectResposta.addEventListener("change",function () {

            cardPergunta.classList.remove(
                "respostaCorreta"
            );

            cardPergunta.classList.remove(
                "respostaErrada"
            );

            if (
                selectResposta.value ===
                respostaCorreta
            ) {

                cardPergunta.classList.add(
                    "respostaCorreta"
                );

            } else {

                cardPergunta.classList.add(
                    "respostaErrada"
                );

            }

        }
    );

    cardPergunta.appendChild(tituloPergunta);
    cardPergunta.appendChild(selectResposta);
    listaPerguntas.appendChild(cardPergunta);
    inputPergunta.value = "";
    inputOpcao1.value = "";
    inputOpcao2.value = "";
    inputOpcao3.value = "";
    checkboxOpcao1.checked = false;
    checkboxOpcao2.checked = false;
    checkboxOpcao3.checked = false;

});