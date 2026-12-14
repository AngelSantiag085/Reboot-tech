// REBOOT TECH - personaliza este número con tu WhatsApp en formato internacional.
const WHATSAPP_NUMBER = "522282575676"; // Ejemplo México: 5212281234567

function openWhatsApp(message = "Hola, quiero solicitar información sobre un servicio técnico.") {
  if (WHATSAPP_NUMBER.includes("X")) {
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp();
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const device = data.get("device");
  const issue = data.get("issue").trim();
  const message = `Hola, soy ${name}. Quiero solicitar soporte para: ${device}.\\nProblema: ${issue}`;
  openWhatsApp(message);
});

document.getElementById("year").textContent = new Date().getFullYear();


/* =========================================
   CARRUSEL
========================================= */

// Seleccionar todos los carruseles
const carousels = document.querySelectorAll("[data-carousel]");

// Recorrer cada carrusel
carousels.forEach((carousel) => {

    // Elementos del carrusel
    const track = carousel.querySelector(".carousel-track");

    const slides = Array.from(
        track.querySelectorAll(".carousel-slide")
    );

    const previousButton = carousel.querySelector(".carousel-prev");

    const nextButton = carousel.querySelector(".carousel-next");

    const dotsContainer = carousel.parentElement.querySelector(".carousel-dots");


    // Variables
    let currentIndex = 0;

    let autoplay;


    // Crear indicadores
    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.classList.add("carousel-dot");

        dot.type = "button";

        dot.setAttribute(
            "aria-label",
            `Ir a la fotografía ${index + 1}`
        );

        dot.addEventListener("click", () => {

            goToSlide(index);

            restartAutoplay();

        });

        dotsContainer.appendChild(dot);

    });


    // Obtener los indicadores
    const dots = Array.from(
        dotsContainer.querySelectorAll(".carousel-dot")
    );


    // Cambiar fotografía
    function updateCarousel() {

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;


        // Actualizar indicadores
        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }


    // Ir a una fotografía específica
    function goToSlide(index) {

        currentIndex = (index + slides.length) % slides.length;

        updateCarousel();

    }


    // Fotografía siguiente
    function nextSlide() {

        goToSlide(currentIndex + 1);

    }


    // Fotografía anterior
    function previousSlide() {

        goToSlide(currentIndex - 1);

    }


    // Iniciar cambio automático
    function startAutoplay() {

        stopAutoplay();

        if (
            slides.length > 1 &&
            !window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {

            autoplay = setInterval(nextSlide, 4000);

        }

    }


    // Detener cambio automático
    function stopAutoplay() {

        clearInterval(autoplay);

    }


    // Reiniciar temporizador
    function restartAutoplay() {

        startAutoplay();

    }


    // Eventos de las flechas
    nextButton.addEventListener("click", () => {

        nextSlide();

        restartAutoplay();

    });


    previousButton.addEventListener("click", () => {

        previousSlide();

        restartAutoplay();

    });


    // Pausar cuando el cliente pasa el cursor
    carousel.addEventListener("mouseenter", stopAutoplay);


    // Reanudar cuando sale el cursor
    carousel.addEventListener("mouseleave", startAutoplay);


    // Pausar cuando se navega con teclado dentro del carrusel
    carousel.addEventListener("focusin", stopAutoplay);


    // Reanudar cuando el foco sale
    carousel.addEventListener("focusout", (event) => {

        if (!carousel.contains(event.relatedTarget)) {

            startAutoplay();

        }

    });


    // Configuración inicial
    updateCarousel();

    startAutoplay();

});
