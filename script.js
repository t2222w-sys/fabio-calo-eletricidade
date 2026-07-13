/* ==========================================================================
   Comportamentos Interativos — Fábio Caló Eletricidade, Lda.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ================= 1. HEADER SCROLL EFFECT =================
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      // Compacta o header
      header.firstElementChild.classList.replace('h-20', 'h-16');
    } else {
      header.classList.remove('scrolled');
      header.firstElementChild.classList.replace('h-16', 'h-20');
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  // ================= 2. MENU MOBILE TOGGLE =================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
      mobileMenu.classList.remove('hidden');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark text-2xl"></i>';
    } else {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-2xl"></i>';
    }
  });

  // Fecha o menu mobile quando clica num link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars text-2xl"></i>';
    });
  });


  // ================= 3. ANIMAÇÕES SUAVES AO SCROLL (Apenas secções internas) =================
  // Animamos apenas as secções de conteúdo abaixo da Hero (#inicio) para que o primeiro impacto seja imediato
  const animSections = document.querySelectorAll('section:not(#inicio)');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animSections.forEach(section => {
      section.classList.add('fade-in-section');
      sectionObserver.observe(section);
    });
  } else {
    // Caso o navegador não suporte IntersectionObserver, removemos restrições de opacidade
    animSections.forEach(section => {
      section.style.opacity = '1';
      section.style.transform = 'none';
    });
  }


  // ================= 4. SUBMISSÃO DE FORMULÁRIO DE ORÇAMENTO =================
  const orcamentoForm = document.getElementById('orcamento-form');
  const formSuccess = document.getElementById('form-success');

  if (orcamentoForm) {
    orcamentoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const email = document.getElementById('email').value;
      const serviceType = document.getElementById('service-type').value;
      const message = document.getElementById('message').value;

      console.log('Pedido de orçamento recebido:', { name, phone, email, serviceType, message });

      const submitBtn = orcamentoForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'A ENVIAR...';

      setTimeout(() => {
        submitBtn.textContent = 'ENVIADO!';
        submitBtn.classList.replace('bg-brandGold', 'bg-green-600');
        formSuccess.classList.remove('hidden');
        orcamentoForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          submitBtn.classList.replace('bg-green-600', 'bg-brandGold');
          formSuccess.classList.add('hidden');
        }, 5000);
      }, 1500);
    });
  }


  // ================= 5. SUBMISSÃO DE FORMULÁRIO DE FEEDBACK =================
  const feedbackForm = document.getElementById('feedback-form');
  const feedbackSuccess = document.getElementById('feedback-success');

  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const recommend = feedbackForm.querySelector('input[name="recommend"]:checked').value;
      const comment = document.getElementById('feedback-text').value;

      console.log('Avaliação recebida:', { recommend, comment });

      const submitBtn = feedbackForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'A PROCESSAR...';

      setTimeout(() => {
        submitBtn.textContent = 'AVALIAÇÃO SUBMETIDA!';
        submitBtn.classList.replace('bg-brandDark', 'bg-green-600');
        feedbackSuccess.classList.remove('hidden');
        feedbackForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'ENVIAR AVALIAÇÃO';
          submitBtn.classList.replace('bg-green-600', 'bg-brandDark');
          feedbackSuccess.classList.add('hidden');
        }, 5000);
      }, 1200);
    });
  }

});
