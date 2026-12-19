// Main site interactions

document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky navbar shadow
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
  }

  // Language / Direction switcher (NO automatic translation)
  const langSwitch = document.getElementById('lang-switch');
  const langLabel = document.getElementById('lang-label');
  let isRtl = false;

  if (langSwitch) {
    langSwitch.addEventListener('click', () => {
      isRtl = !isRtl;
      document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
      document.documentElement.lang = isRtl ? 'sd' : 'en';
      document.body.classList.toggle('rtl', isRtl);
      if (langLabel) langLabel.textContent = isRtl ? 'سنڌي' : 'EN';
      // Persist preference
      localStorage.setItem('village-lang-dir', isRtl ? 'rtl' : 'ltr');
    });

    // Restore preference
    const saved = localStorage.getItem('village-lang-dir');
    if (saved === 'rtl') {
      isRtl = true;
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'sd';
      document.body.classList.add('rtl');
      if (langLabel) langLabel.textContent = 'سنڌي';
    }
  }

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', highlightNav);
  highlightNav();
});
