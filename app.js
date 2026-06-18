// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollReveal();
  initActiveLinksObserver();
  initTestimonialCarousel();
  initModal();
});

// 1. Header fixo com fundo desfocado ao rolar a página
function initHeader() {
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 2. Menu Mobile (Hamburguer)
function initMobileMenu() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    navOverlay.classList.toggle('active');
    
    // Trava o scroll da página quando menu estiver aberto
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Fecha o menu ao clicar em qualquer link
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// 3. Efeitos de Revelação ao Rolar (Scroll Reveal)
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Para animar apenas uma vez
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

// 4. Marcação ativa dos links de navegação com base na seção visível
function initActiveLinksObserver() {
  const sections = document.querySelectorAll('section, footer');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-20% 0px -60% 0px'
  });

  sections.forEach(section => {
    if (section.id) navObserver.observe(section);
  });
}

// 5. Filtro do Menu de Serviços
function filterServices(category) {
  // Ocultar todas as categorias
  const categories = document.querySelectorAll('.service-category');
  categories.forEach(cat => {
    cat.style.display = 'none';
  });

  // Mostrar a selecionada
  const activeCat = document.getElementById(`cat-${category}`);
  if (activeCat) {
    activeCat.style.display = 'block';
  }

  // Atualizar botões das Abas
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.classList.remove('active');
    // Verifica se a categoria bate com o parâmetro onclick
    if (btn.getAttribute('onclick').includes(category)) {
      btn.classList.add('active');
    }
  });
}

// Vincular filtro de serviços globalmente para funcionar via atributo onclick do HTML
window.filterServices = filterServices;

// 6. Carrossel Automático de Depoimentos
let currentSlide = 0;
let slideInterval;

function initTestimonialCarousel() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  if (slides.length === 0) return;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });

    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    let next = currentSlide + 1;
    if (next >= slides.length) {
      next = 0;
    }
    showSlide(next);
  }

  // Evento dos Dots
  window.setSlide = function(index) {
    showSlide(index);
    resetInterval();
  };

  // Iniciar Rotação Automática
  function startInterval() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
  }

  startInterval();
}

// 7. Controle de Modal de Agendamento
function initModal() {
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const triggers = document.querySelectorAll('.btn-modal-trigger');
  const bookingDateInput = document.getElementById('bookingDate');

  // Abre Modal
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // impede scroll de fundo
    });
  });

  // Fecha Modal
  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Define data mínima (amanhã) no input de data do formulário
  if (bookingDateInput) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');
    
    bookingDateInput.min = `${year}-${month}-${day}`;
    bookingDateInput.value = `${year}-${month}-${day}`;
  }
}

// 8. Envio de Agendamento com integração simulada para o WhatsApp
function handleBooking(event) {
  event.preventDefault();
  
  const name = document.getElementById('bookingName').value;
  const phone = document.getElementById('bookingPhone').value;
  const service = document.getElementById('bookingService').value;
  const dateVal = document.getElementById('bookingDate').value;
  const timeVal = document.getElementById('bookingTime').value;

  // Formata data brasileira (DD/MM/AAAA)
  const dateObj = new Date(dateVal + 'T00:00:00');
  const formattedDate = dateObj.toLocaleDateString('pt-BR');

  // Texto persuasivo estruturado para o WhatsApp da Barbearia
  const textMessage = `Olá, gostaria de solicitar um agendamento na Barbearia Al Capone:
  
*Cliente:* ${name}
*Contato:* ${phone}
*Rito:* ${service}
*Data:* ${formattedDate}
*Horário:* ${timeVal}

Aguardo confirmação da cadeira reservada. Obrigado.`;

  const encodedText = encodeURIComponent(textMessage);
  
  // Número de telefone fictício (ex: 5511999998888) representando a Barbearia
  const whatsappUrl = `https://api.whatsapp.com/send?phone=551134567890&text=${encodedText}`;

  // Feedback visual elegante (Toast/Alerta)
  alert(`Cadeira Reservada com Sucesso, ${name}!\nVocê será redirecionado para o WhatsApp da barbearia para confirmar os detalhes finais do seu ritual.`);

  // Redireciona
  window.open(whatsappUrl, '_blank');

  // Fecha Modal
  const modalOverlay = document.getElementById('modalOverlay');
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  
  // Limpa formulário
  document.getElementById('bookingForm').reset();
}

// Vincula a função de envio ao escopo global para o formulário
window.handleBooking = handleBooking;
