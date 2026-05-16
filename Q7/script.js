const ul = document.querySelector("ul");
const botaoAdicionar = document.getElementById("botaoAdicionar")

botaoAdicionar.addEventListener("click", function () {

    let contador = 0;
    const li = document.createElement("li");
    const botaoDiminuir = document.createElement("button");
    const botaoAumentar = document.createElement("button");
    botaoDiminuir.innerText = "-";
    botaoAumentar.innerText = "+";
    const span = document.createElement("span");
    span.innerText = "0";

    botaoDiminuir.addEventListener("click", function () {
        contador--;
        span.innerText = contador;
    }
    );

    botaoAumentar.addEventListener("click", function () {
        contador++;
        span.innerText = contador;
    }
    );

    li.appendChild(botaoDiminuir);
    li.appendChild(span);
    li.appendChild(botaoAumentar);
    ul.appendChild(li);
});