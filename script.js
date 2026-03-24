// ========== ANIMACIONES AL HACER SCROLL (FADE-UP) ==========
const faders = document.querySelectorAll('.fade-up');
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -20px 0px" };

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

// Agregar clase fade-up a elementos clave
document.querySelectorAll('.menu-category, .testimonial-card, .about-text, .contact-info, .eventos-card, .gallery-item, .grid-2col > div, .about-image').forEach(el => {
  el.classList.add('fade-up');
  appearOnScroll.observe(el);
});

// Verificar elementos ya visibles al cargar
document.querySelectorAll('.fade-up').forEach(el => {
  if (el.getBoundingClientRect().top < window.innerHeight) {
    el.classList.add('visible');
  }
});

// ========== SCROLL SUAVE PARA NAVEGACIÓN ==========
document.querySelectorAll('.nav-links a, .btn[href="#menu"], .btn[href="#sucursales"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========== MOSTRAR AÑO ACTUAL EN FOOTER (OPCIONAL) ==========
const yearSpan = document.querySelector('footer p:last-child');
if (yearSpan) {
  const currentYear = new Date().getFullYear();
  yearSpan.innerHTML = `&copy; ${currentYear} Todos los derechos reservados.`;
}

// ========== EFECTO DE CARGA SUAVE ==========
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});