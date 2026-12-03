const contactConfig = {
  businessEmail: '',
  whatsappNumber: ''
};

const email = contactConfig.businessEmail.trim();
const whatsapp = contactConfig.whatsappNumber.trim();

if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  document.querySelectorAll('[data-contact="email"]').forEach((link) => {
    link.href = `mailto:${email}`;
    link.hidden = false;
  });
}

if (/^[1-9]\d{7,14}$/.test(whatsapp)) {
  document.querySelectorAll('[data-contact="whatsapp"]').forEach((link) => {
    link.href = `https://wa.me/${whatsapp}`;
    link.hidden = false;
  });
}

const contactUnavailable = document.querySelector('[data-contact-unavailable]');
if (contactUnavailable && document.querySelector('[data-contact]:not([hidden])')) {
  contactUnavailable.hidden = true;
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });

  window.matchMedia('(min-width: 801px)').addEventListener('change', (event) => {
    if (event.matches) {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    }
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
