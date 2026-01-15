console.log("script cargado ✅");

// ===== MENÚ HAMBURGUESA =====
const hamburger = document.querySelector(".hamburger");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu a");

if (hamburger && menu) {
  hamburger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Cerrar menú al hacer click en cualquier link
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      hamburger.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ===== HERO SLIDER (DESLIZANTE) ===== */
const track = document.querySelector(".slides-track");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".nav.prev");
const nextBtn = document.querySelector(".nav.next");
const dots = document.querySelectorAll(".hero-dot");

let current = 0;
let intervalId = null;
const AUTOPLAY_MS = 7000; // <-- tiempo entre slides (7s). Cambiá acá.

function updateSlider() {
  if (!track) return;

  track.style.transform = `translateX(-${current * 100}%)`;

  dots.forEach(d => d.classList.remove("active"));
  if (dots[current]) dots[current].classList.add("active");
}

function nextSlide() {
  current = (current + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  updateSlider();
}

function startAutoplay() {
  stopAutoplay();
  intervalId = setInterval(nextSlide, AUTOPLAY_MS);
}

function stopAutoplay() {
  if (intervalId) clearInterval(intervalId);
}

function restartAutoplay() {
  startAutoplay();
}

if (track && slides.length > 0 && prevBtn && nextBtn) {
  updateSlider();
  startAutoplay();

  nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoplay();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      current = i;
      updateSlider();
      restartAutoplay();
    });
  });

  // Pausar cuando el mouse está arriba (opcional pero pro)
  const slider = document.querySelector(".slider");
  if (slider) {
    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);
  }
} else {
  console.warn("Slider deslizante no inicializado. Revisá .slides-track / botones / slides.");
  console.log({ track, slides: slides.length, prevBtn, nextBtn, dots: dots.length });
}

// ===== Carrusel de propiedades: dots según scroll =====
const cardsTrack = document.getElementById("cardsTrack");
const cardsDots = document.querySelectorAll("#cardsDots .cards-dot");

if (cardsTrack && cardsDots.length) {
  function setActiveDot(i) {
    cardsDots.forEach(d => d.classList.remove("active"));
    if (cardsDots[i]) cardsDots[i].classList.add("active");
  }

  function scrollToPage(i) {
    const cardWidth = cardsTrack.firstElementChild?.getBoundingClientRect().width || 280;
    const gap = 18;
    const pageWidth = (cardWidth + gap) * 1; // 1 card por “paso” (podés cambiar)
    cardsTrack.scrollTo({ left: i * pageWidth, behavior: "smooth" });
  }

  cardsDots.forEach((dot, i) => {
    dot.addEventListener("click", () => scrollToPage(i));
  });

  cardsTrack.addEventListener("scroll", () => {
    const maxScroll = cardsTrack.scrollWidth - cardsTrack.clientWidth;
    if (maxScroll <= 0) return;

    const progress = cardsTrack.scrollLeft / maxScroll;
    const index = Math.round(progress * (cardsDots.length - 1));
    setActiveDot(index);
  });
}

// ===== Drag horizontal para cards =====
const trackCards = document.getElementById("cardsTrack");

if (trackCards) {
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  trackCards.addEventListener("mousedown", (e) => {
    isDown = true;
    trackCards.classList.add("dragging");
    startX = e.pageX - trackCards.offsetLeft;
    scrollLeft = trackCards.scrollLeft;
  });

  trackCards.addEventListener("mouseleave", () => {
    isDown = false;
    trackCards.classList.remove("dragging");
  });

  trackCards.addEventListener("mouseup", () => {
    isDown = false;
    trackCards.classList.remove("dragging");
  });

  trackCards.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - trackCards.offsetLeft;
    const walk = (x - startX) * 1.2; // velocidad (ajustable)
    trackCards.scrollLeft = scrollLeft - walk;
  });

  // En mobile ya funciona con swipe nativo, pero esto ayuda a que no seleccione links
  trackCards.addEventListener("click", (e) => {
    if (trackCards.classList.contains("dragging")) {
      e.preventDefault();
    }
  });
}

// ===== TASACIONES → WHATSAPP =====
const formTasaciones = document.querySelector("#tasaciones-form");

if (formTasaciones) {
  formTasaciones.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = formTasaciones.nombre.value.trim();
    const telefono = formTasaciones.telefono.value.trim();
    const zona = formTasaciones.zona.value.trim();
    const tipo = formTasaciones.tipo.value;
    const mensajeExtra = formTasaciones.mensaje.value.trim();

    const mensaje = `
Hola Olympo Propiedades, quiero solicitar una tasación.

Nombre: ${nombre}
Teléfono: ${telefono}
Zona/Barrio: ${zona}
Tipo de propiedad: ${tipo}
Comentario: ${mensajeExtra || "—"}
    `.trim();

    const mensajeCodificado = encodeURIComponent(mensaje);

    const numeroWhatsApp = "59894519042"; // <-- CAMBIÁ ESTE NÚMERO
    const url = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;

    window.open(url, "_blank");
  });
}


// ===== CONTADORES ANIMADOS (NOSOTROS) =====
const counters = document.querySelectorAll(".number");

const animateCounter = (counter) => {
  const target = +counter.dataset.target;
  const duration = 1200; // ms (ajustable)
  const startTime = performance.now();

  const update = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const value = Math.floor(progress * target);
    counter.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target;
    }
  };

  requestAnimationFrame(update);
};

// Observa cuando la sección entra en pantalla
const aboutSection = document.querySelector("#nosotros");

if (aboutSection) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(counter => animateCounter(counter));
          obs.disconnect(); // se ejecuta solo una vez
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(aboutSection);
}

// ===== CONTACTO → WHATSAPP =====
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = contactForm.nombre.value.trim();
    const telefono = contactForm.telefono.value.trim();
    const motivo = contactForm.motivo.value;
    const mensajeExtra = contactForm.mensaje.value.trim();

    if (!nombre || !telefono || !motivo) {
      alert("Por favor completá Nombre, Teléfono y Motivo.");
      return;
    }

    const mensaje = `
Hola Olympo Propiedades, quiero hacer una consulta.

Nombre: ${nombre}
Teléfono: ${telefono}
Motivo: ${motivo}
Mensaje: ${mensajeExtra || "—"}
    `.trim();

    const numeroWhatsApp = "59899123456"; // <-- CAMBIÁ ESTE NÚMERO
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
  });
}
