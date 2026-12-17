'use strict';
const notice = document.querySelector('.demo-dialog');
document.querySelectorAll('[data-demo]').forEach(link => {
  link.addEventListener('click', event => {
    if (notice && typeof notice.showModal === 'function') {
      event.preventDefault();
      notice.showModal();
    }
  });
});
