'use strict';
const toggle = document.querySelector('.Toggle');
const menu = document.querySelector('.NavMenu');
const mobile = matchMedia('(width < 900px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function setMenu(open) {
  toggle.classList.toggle('active', open);
  menu.classList.toggle('active', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  menu.inert = mobile.matches && !open;
}
if (toggle && menu) {
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
  mobile.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', event => { if (event.target.closest('a:not([data-area-toggle])')) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.classList.contains('active')) { setMenu(false); toggle.focus(); } });
  setMenu(false);
}
const area = document.querySelector('[data-area-toggle]');
if (area) area.addEventListener('click', event => {
  event.preventDefault();
  const open = area.parentElement.classList.toggle('is-open');
  area.setAttribute('aria-expanded', String(open));
});
const dialog = document.querySelector('.demo-dialog');
document.querySelectorAll('[data-demo]').forEach(link => link.addEventListener('click', event => {
  if (dialog && typeof dialog.showModal === 'function') {
    event.preventDefault();
    dialog.showModal();
  }
}));
if (document.querySelector('.swiper') && typeof Swiper !== 'undefined') {
  new Swiper('.swiper', {
    loop: true, effect: 'slide', speed: reduced.matches ? 0 : 2000,
    autoplay: reduced.matches ? false : { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
}
if (document.querySelector('.splide') && typeof Splide !== 'undefined') {
  new Splide('.splide', { type: 'loop', perPage: 3, perMove: 1, gap: '20px', breakpoints: { 640: { perPage: 1 } } }).mount();
}
const reveal = document.querySelectorAll('.elem');
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('isAnimate'); observer.unobserve(entry.target); }
  }), { rootMargin: `0px 0px -${Math.round(innerHeight / 3)}px 0px` });
  reveal.forEach(element => observer.observe(element));
} else { reveal.forEach(element => element.classList.add('isAnimate')); }
