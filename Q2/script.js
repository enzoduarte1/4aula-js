const ListaUL = document.getElementById("lista-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const form = document.getElementById("form-tarefa");

form.addEventListener("submit", function (event) {

    const task = inputTarefa.value;
    inputTarefa.value = "";
    ListaUL.innerHTML += `<li>${task}</li>`;
    event.preventDefault();
});