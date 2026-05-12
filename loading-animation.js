const loadingOverlay = document.getElementById('loadingOverlay');
const bookCover = document.querySelector('.book-cover');

function showLoadingAnimation(url) {
  if (!loadingOverlay || !bookCover) {
    window.location.href = url;
    return;
  }
  loadingOverlay.classList.add('visible');
  bookCover.classList.add('animate');
  setTimeout(() => {
    window.location.href = url;
  }, 1500);
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || link.target === '_blank') return;
    if (link.classList.contains('get-started-btn')) return;

    link.addEventListener('click', event => {
      event.preventDefault();
      showLoadingAnimation(link.href);
    });
  });

  document.querySelectorAll('.get-started-btn').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const modal = document.getElementById('signInPopup');
      if (modal) {
        modal.dataset.target = button.dataset.target || button.getAttribute('href');
        modal.classList.add('active');
      }
    });
  });
});
