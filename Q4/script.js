const box = document.getElementById("box");
const container = document.getElementById("container");
let ativa = false;

box.addEventListener("click", function (event) {

    event.stopPropagation();
    ativa = true;
    box.classList.add("ativa");
});

document.addEventListener("click", function () {

    ativa = false;
    box.classList.remove("ativa");
});

document.addEventListener("keydown", function (event) {
    if (!ativa) {
        return;
    }
    let passo = 10;
    if (event.shiftKey) {
        passo = 100;
    }
    let left = box.offsetLeft;
    let top = box.offsetTop;
    const maxLeft = container.clientWidth - box.clientWidth;
    const maxTop = container.clientHeight - box.clientHeight;
    if (event.key === "ArrowRight") {
        left += passo;
        if (left > maxLeft) {
            left = maxLeft;
        }
    }
    if (event.key === "ArrowLeft") {
        left -= passo;
        if (left < 0) {
            left = 0;
        }
    }
    if (event.key === "ArrowDown") {
        top += passo;
        if (top > maxTop) {
            top = maxTop;
        }
    }
    if (event.key === "ArrowUp") {
        top -= passo;
        if (top < 0) {
            top = 0;
        }
    }
    box.style.left = `${left}px`;
    box.style.top = `${top}px`;

});