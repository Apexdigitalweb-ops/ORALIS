// ============================================================
// ORALIS PRECISION — script.js
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  const navbar  = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.navbar__links a[href^="#"]'));

  // ----------------------------------------------------------
  // 1. Navbar: transparente no topo, frosted ao scrollar
  // ----------------------------------------------------------
  const handleNavbarScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('navbar--transparent');
    } else {
      navbar.classList.remove('scrolled');
      navbar.classList.add('navbar--transparent');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ----------------------------------------------------------
  // 2. Navbar active link — segue a seção visível na ordem
  // ----------------------------------------------------------
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const setActiveLink = () => {
    // Altura total da viewport
    const scrollY    = window.scrollY;
    const winH       = window.innerHeight;
    const docH       = document.documentElement.scrollHeight;

    // Se chegou no fim da página → marca o último link
    if (scrollY + winH >= docH - 8) {
      navLinks.forEach(l => l.classList.remove('active'));
      const last = navLinks[navLinks.length - 1];
      if (last) last.classList.add('active');
      return;
    }

    // Encontra a seção cujo topo acabou de passar pela linha dos 35% da tela
    let current = sections[0];
    for (const section of sections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= winH * 0.35) {
        current = section;
      }
    }

    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', isActive);
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink(); // estado inicial

  // ----------------------------------------------------------
  // 3. Parallax do dente — acompanha o scroll
  // ----------------------------------------------------------
  const toothWrap = document.getElementById('toothParallax');

  if (toothWrap) {
    window.addEventListener('scroll', () => {
      const offset = window.pageYOffset * 0.28;
      toothWrap.style.transform = `translateY(calc(-50% - ${offset}px))`;
    }, { passive: true });
  }

  // ----------------------------------------------------------
  // 4. Scroll Reveal Animation
  // ----------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => revealObserver.observe(el));

  // ----------------------------------------------------------
  // 5. Back-to-top button
  // ----------------------------------------------------------
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  // ----------------------------------------------------------
  // 6. Smooth scroll para links de âncora
  // ----------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href   = anchor.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH   = navbar?.offsetHeight ?? 80;
        const top    = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ----------------------------------------------------------
  // 7. Formulário — toast de sucesso elegante
  // ----------------------------------------------------------
  const form      = document.getElementById('consultationForm');
  const submitBtn = document.getElementById('submitBtn');

  if (form && submitBtn) {
    const toast = document.createElement('div');
    toast.className = 'form-toast';
    toast.innerHTML = `
      <span class="material-symbols-outlined form-toast__icon">check_circle</span>
      <span>Solicitação enviada! Entraremos em contato em breve.</span>
    `;
    form.insertBefore(toast, submitBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitBtn.disabled    = true;
      submitBtn.textContent = 'Enviando…';

      setTimeout(() => {
        submitBtn.style.display = 'none';
        toast.classList.add('visible');
        form.reset();

        setTimeout(() => {
          toast.classList.remove('visible');
          submitBtn.style.display  = '';
          submitBtn.disabled       = false;
          submitBtn.textContent    = 'Garantir Agendamento';
        }, 5000);
      }, 500);
    });
  }

});
