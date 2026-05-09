// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// Quiz demo — highlight correct answer on click
document.querySelectorAll('.q-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.question-card');
    card.querySelectorAll('.q-opt').forEach(b => {
      b.classList.remove('q-selected', 'q-wrong');
      if (b.classList.contains('q-correct')) b.style.borderColor = '';
    });
    if (!btn.classList.contains('q-correct')) {
      btn.classList.add('q-wrong');
      btn.style.background = 'rgba(239,68,68,.25)';
      btn.style.borderColor = 'rgba(239,68,68,.6)';
    }
  });
});
