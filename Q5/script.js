const box = document.getElementById("box");
const container = document.getElementById("container");
let podeArrastar = false;
let offsetX = 0;
let offsetY = 0;

box.addEventListener("mousedown", function (event) {
    podeArrastar = true;
    box.classList.add("ativa");
    const containerRect = container.getBoundingClientRect();
    offsetX = event.clientX - containerRect.left - box.offsetLeft;
    offsetY = event.clientY - containerRect.top - box.offsetTop;
});

document.addEventListener("mouseup", function () {
    podeArrastar = false;
    box.classList.remove("ativa");
});

document.addEventListener("mousemove", function (event) {

    if (!podeArrastar) {
        return;
    }
    const containerRect = container.getBoundingClientRect();
    let left = event.clientX - offsetX;
    let top = event.clientY - offsetY;
    left -= containerRect.left;
    top -= containerRect.top;
    const maxLeft = container.clientWidth - box.clientWidth;
    const maxTop = container.clientHeight - box.clientHeight;

    if (left < 0) {
        left = 0;
    }

    if (left > maxLeft) {
        left = maxLeft;
    }

    if (top < 0) {
        top = 0;
    }

    if (top > maxTop) {
        top = maxTop;
    }

    box.style.left = `${left}px`;
    box.style.top = `${top}px`;

});