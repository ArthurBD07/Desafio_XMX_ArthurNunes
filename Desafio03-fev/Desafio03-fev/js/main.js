/**
 * Scripts básicos de interação e UX
 * Descrição: melhora experiência do usuário sem dependências externas
 */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScroll();
  initRevealOnScroll();
});

/* =========================
   Scroll suave entre seções
   ========================= */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);

      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
}

/* =========================
   Animação ao entrar na tela
   ========================= */
function initRevealOnScroll() {
  const elements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    // fallback simples
    elements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // performance
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach(el => observer.observe(el));
}
