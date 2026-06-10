let indice = 0;
const slides = document.querySelectorAll(".slide");

function mostrarSlide() {
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[indice].classList.add("active");

    indice++;
    if (indice >= slides.length) {
        indice = 0;
    }
}

mostrarSlide();
setInterval(mostrarSlide, 3000); // cambia cada 3 segundos