'use strict';

// One shared controller for the mobile navigation on every portfolio page.
const toggle = document.querySelector('.Toggle');
const menu = document.querySelector('.NavMenu');
const mobile = window.matchMedia('(width < 900px)');

if (toggle && menu) {
  function setMenu(open) {
    toggle.classList.toggle('active', open);
    menu.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menu.inert = mobile.matches && !open;
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      setMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => setMenu(false));
  setMenu(false);
}
