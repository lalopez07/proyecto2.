function mostrarSeccion(id) {
    const secciones = document.querySelectorAll("section");
    secciones.forEach(function(sec) {
        sec.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function mostrarSlide(index) {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slides[index].classList.add("active");
}

function cambiarSlide(n) {
    slideIndex += n;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    mostrarSlide(slideIndex);
}

setInterval(function() {
    cambiarSlide(1);
}, 3000);
