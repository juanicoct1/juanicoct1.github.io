// Nav: efecto blur al hacer scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Nav mobile: toggle
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Cerrar nav mobile al clicar un enlace
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Fade-in de secciones con Intersection Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    // Ligero stagger entre elementos del mismo grupo
    const delay = (entry.target.dataset.delay || 0) * 80;
    setTimeout(() => entry.target.classList.add('visible'), delay);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

// Añadir stagger a elementos dentro de grids/timelines
function applyStagger(selector) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.dataset.delay = i;
    observer.observe(el);
  });
}

applyStagger('.timeline-item.fade-in');
applyStagger('.skill-card');
applyStagger('.project-card.fade-in');
applyStagger('.edu-card.fade-in');
applyStagger('.contact-card.fade-in');

// Resaltar enlace activo en el nav según sección visible
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
