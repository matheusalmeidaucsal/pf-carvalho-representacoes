// =========================================================
// 1. MENU MOBILE (ABRE E FECHA NO CELULAR)
// =========================================================
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Fecha o menu automaticamente quando o usuário clica em um link
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================================================
// 2. ANO ATUAL AUTOMÁTICO NO RODAPÉ
// =========================================================
const anoAtual = document.getElementById('anoAtual');
if (anoAtual) {
  anoAtual.textContent = new Date().getFullYear();
}

// =========================================================
// 3. ANIMAÇÃO SUAVE NOS NÚMEROS DE DESTAQUE
// =========================================================
const counters = document.querySelectorAll('.metric strong[data-target]');

const animateCounter = (el) => {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 900;
  const startTime = performance.now();

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Desaceleração suave no final
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(eased * target);
    el.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

// Inicia a animação apenas quando os números estiverem visíveis
if ('IntersectionObserver' in window && counters.length > 0) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

// =========================================================
// 4. FORMULÁRIO DE CONTATO (SIMULAÇÃO PARA ESTUDO)
//    Dica: no futuro você pode enviar direto para WhatsApp
//    ou integrar com serviços como Formspree / EmailJS.
// =========================================================
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = contactForm.nome.value.trim();
    const telefone = contactForm.telefone.value.trim();
    const mensagem = contactForm.mensagem.value.trim();

    if (!nome || !telefone || !mensagem) {
      formFeedback.textContent = 'Por favor, preencha nome, telefone e mensagem.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    formFeedback.textContent = `Obrigado, ${nome}! Mensagem registrada com sucesso (modo demonstração).`;
    formFeedback.className = 'form-feedback success';
    contactForm.reset();
  });
}
