const textoTarefa = document.getElementById("textoTarefa");

const botaoAdicionar = document.getElementById("botaoAdicionar");

const listaTarefas = document.getElementById("listaTarefas");

botaoAdicionar.addEventListener("click", function () {

    const valorTarefa = textoTarefa.value;
    const li = document.createElement("li");
    li.innerText = valorTarefa;
    listaTarefas.appendChild(li);
    textoTarefa.value = "";
    let prioridade = 0;

    li.addEventListener("click", function () {
        prioridade++
        if (prioridade > 2) {
            prioridade = 0;
        }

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