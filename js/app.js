(function() {
  'use strict';

  // --- Configuration ---
  const WHATSAPP_PHONE = '541155550198'; // Replace with real client phone number (include country code)

  // --- DOM Elements ---
  const themeToggle = document.getElementById('theme-toggle');
  const rootHtml = document.documentElement;
  const contactForm = document.getElementById('landing-contact-form');
  const btnSubmitMail = document.getElementById('btn-submit-form');
  const btnSubmitWa = document.getElementById('btn-submit-wa');
  const floatingWhatsappTrigger = document.getElementById('floating-whatsapp-trigger');

  // --- Initialize Application ---
  function init() {
    loadTheme();
    setupEventListeners();
  }

  // --- Theme Management ---
  function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      rootHtml.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      rootHtml.setAttribute('data-theme', 'dark');
    }
  }

  // --- Event Listeners ---
  function setupEventListeners() {
    // Dark mode toggle click
    themeToggle.addEventListener('click', function() {
      const currentTheme = rootHtml.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      rootHtml.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });

    // Form submission via E-mail (standard form mock)
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const originalText = btnSubmitMail.textContent;
      btnSubmitMail.textContent = 'Enviando...';
      btnSubmitMail.disabled = true;
      btnSubmitWa.disabled = true;

      // Mock network request
      setTimeout(() => {
        btnSubmitMail.textContent = '✓ ¡Enviado con éxito!';
        btnSubmitMail.style.backgroundColor = '#82937E';
        btnSubmitMail.style.color = '#FFFFFF';
        contactForm.reset();

        setTimeout(() => {
          btnSubmitMail.textContent = originalText;
          btnSubmitMail.style.backgroundColor = '';
          btnSubmitMail.style.color = '';
          btnSubmitMail.disabled = false;
          btnSubmitWa.disabled = false;
        }, 3000);
      }, 1500);
    });

    // Direct WhatsApp Form Submission (reads form inputs and opens WhatsApp link)
    btnSubmitWa.addEventListener('click', function() {
      const nameField = document.getElementById('form-name');
      const serviceField = document.getElementById('form-service');
      const msgField = document.getElementById('form-msg');

      // Trigger standard HTML5 validation first
      if (!nameField.checkValidity()) {
        nameField.reportValidity();
        return;
      }
      if (!msgField.checkValidity()) {
        msgField.reportValidity();
        return;
      }

      // Collect data
      const name = nameField.value.trim();
      const serviceText = serviceField.options[serviceField.selectedIndex].text;
      const message = msgField.value.trim();

      // Build WhatsApp message content
      const baseMessage = `Hola Aura Studio! Mi nombre es *${name}*.\n\nEstoy interesado en: *${serviceText}*.\n\nDetalles del proyecto:\n"${message}"`;
      
      // Encode URI
      const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(baseMessage)}`;

      // Visual feedback
      const originalText = btnSubmitWa.textContent;
      btnSubmitWa.textContent = 'Abriendo WhatsApp...';
      btnSubmitWa.disabled = true;
      btnSubmitMail.disabled = true;

      setTimeout(() => {
        // Open WhatsApp link in new tab
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        
        btnSubmitWa.textContent = '✓ ¡Redireccionado!';
        contactForm.reset();

        setTimeout(() => {
          btnSubmitWa.textContent = originalText;
          btnSubmitWa.disabled = false;
          btnSubmitMail.disabled = false;
        }, 2000);
      }, 1000);
    });
  }

  // Run app
  init();

})();
