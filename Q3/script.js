const input = document.getElementById("nome-completo");
input.addEventListener("keydown", function (event) {

    const tecla = event.key;
    const permitidas = /^[a-zA-Z ]$/.test(tecla);
    const teclasEspeciais = [
        "Backspace",
        "Tab",
        "ArrowLeft",
        "ArrowRight",
        "Delete"
    ];
    if (!permitidas && !teclasEspeciais.includes(tecla)) {
        event.preventDefault();
    }
});