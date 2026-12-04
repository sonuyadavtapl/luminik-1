const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const menuClose = document.querySelector('.mobile-menu-close');

function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  mobileMenu.setAttribute('aria-hidden', String(!open));
  menuToggle?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
menuToggle?.addEventListener('click', () => setMenu(true));
menuClose?.addEventListener('click', () => setMenu(false));
mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

document.getElementById('year').textContent = new Date().getFullYear();

// Review carousel
const track = document.querySelector('.review-track');
const cards = [...document.querySelectorAll('.review-card')];
let reviewIndex = 0;
function visibleReviews() { return window.innerWidth <= 640 ? 1 : window.innerWidth <= 900 ? 2 : 3; }
function updateReviews() {
  const max = Math.max(0, cards.length - visibleReviews());
  reviewIndex = Math.min(reviewIndex, max);
  const cardWidth = cards[0].getBoundingClientRect().width + 14;
  track.style.transform = `translateX(${-reviewIndex * cardWidth}px)`;
}
document.querySelector('.slider-btn.next')?.addEventListener('click', () => {
  reviewIndex = reviewIndex >= cards.length - visibleReviews() ? 0 : reviewIndex + 1;
  updateReviews();
});
document.querySelector('.slider-btn.prev')?.addEventListener('click', () => {
  reviewIndex = reviewIndex <= 0 ? Math.max(0, cards.length - visibleReviews()) : reviewIndex - 1;
  updateReviews();
});
window.addEventListener('resize', updateReviews);
updateReviews();

// Service cards guide visitors to booking and prefill the email subject.
document.querySelectorAll('.service-card').forEach(card => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'link');
  const go = () => {
    const service = card.dataset.service;
    const subject = encodeURIComponent(`I'd like to ask about ${service}`);
    window.location.href = `mailto:hello@lunii.example?subject=${subject}`;
  };
  card.addEventListener('click', go);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});

// Newsletter demo: front-end only until connected to an email marketing provider.
const newsletter = document.querySelector('.newsletter');
newsletter?.addEventListener('submit', e => {
  e.preventDefault();
  const input = newsletter.querySelector('input');
  const message = document.querySelector('.newsletter-message');
  if (!input.checkValidity()) { input.reportValidity(); return; }
  message.textContent = 'Thank you — connect your email platform to start collecting subscribers.';
  newsletter.reset();
});

// Subtle reveal-on-scroll using IntersectionObserver.
const revealTargets = document.querySelectorAll('.about-photo, .service-card, .value, .work-item, .ritual-card, .review-card');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${(i % 4) * 75}ms`);
    observer.observe(el);
  });
}
