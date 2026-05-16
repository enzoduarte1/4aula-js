const textoTarefa = document.getElementById("textoTarefa");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const listaTarefa = document.getElementById("listaTarefas");

botaoAdicionar.addEventListener("click", function () {

    const valorTarefa = textoTarefa.value;
    const li = document.createElement("li");

    li.innerText = valorTarefa;
    li.dataset.prioridade = "0";
    listaTarefa.appendChild(li);
    textoTarefa.value = "";

    li.addEventListener("click", function () {

        let prioridade = Number(li.dataset.prioridade);
        prioridade++;

        if (prioridade > 2) {
            prioridade = 0;
        }

        li.dataset.prioridade = prioridade;
        li.classList.remove("medio");
        li.classList.remove("alto");

        if (prioridade === 1) {
            li.classList.add("medio");
        }

        if (prioridade === 2) {
            li.classList.add("alto");
        }

    });

});