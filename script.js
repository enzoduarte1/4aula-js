const select = document.getElementById("productSelect");
const image = document.getElementById("imagem");

const images = {
    musashi: "https://i.postimg.cc/dVb3jccx/ab67616d0000b2734f0f9ef8c709c8451f0088df.jpg",
    sasaki: "https://i.postimg.cc/7LS6Btxz/which-god-could-sasaki-kojiro-from-vagabond-face-always-v0-q8tynyrwklnb1.webp",
    ittosai: "https://i.postimg.cc/JnmhS3nY/dmnlniowxbr81.jpg"
};

select.addEventListener("change", mudarImagem);

function mudarImagem(event) {

    const product = event.target.value;
    image.src = images[product];
}