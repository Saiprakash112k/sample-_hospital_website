// Init AOS animations
AOS.init({ duration: 700, easing: 'ease-out-quart', once: true });

// GSAP entrance for hero headline
window.addEventListener('load', () => {
  const tl = gsap.timeline();
  tl.from('.display-5', { y: 20, opacity: 0, duration: 0.6 });
  tl.from('.lead', { y: 10, opacity: 0, duration: 0.5 }, '-=0.3');
  tl.from('.btn-brand, .btn-outline-brand', { y: 10, opacity: 0, duration: 0.4, stagger: 0.1 }, '-=0.3');
});

// Prevent default submit for demo forms and show a toast-like alert
function interceptForms(selector){
  document.querySelectorAll(selector).forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const toast = document.createElement('div');
      toast.className = 'position-fixed bottom-0 end-0 m-3 p-3 bg-success text-white rounded shadow';
      toast.textContent = 'Thanks! We\'ll be in touch shortly.';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2600);
    });
  });
}
interceptForms('form');

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Back-to-top button
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn){
  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    backToTopBtn.classList.toggle('show', show);
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

// Partners logos slider
if (window.Swiper){
  new Swiper('.partners-swiper', { slidesPerView: 2, spaceBetween: 24, loop: true, autoplay: { delay: 1800 }, breakpoints: { 576:{slidesPerView:3}, 768:{slidesPerView:4}, 992:{slidesPerView:5} } });
}