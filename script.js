// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.setAttribute('aria-label',
      navLinks.classList.contains('active') ? 'Menü schließen' : 'Menü öffnen'
    );
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('active'));
  });
}

// Form submission (placeholder – integrate with your backend/Formspree etc.)
const form = document.querySelector('.kontakt-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Replace with actual submission logic, e.g.:
    // fetch(form.action, { method: 'POST', body: new FormData(form) });
    alert('Vielen Dank! Wir melden uns in Kürze bei Ihnen.');
    form.reset();
  });
}
