window.addEventListener('DOMContentLoaded', () => {
  const mainNav = document.getElementById('mainNav');
  const menuButton = document.querySelector('.navbar-toggler');
  const menu = document.getElementById('navbarResponsive');
  const year = document.getElementById('year');
  let scrollPos = window.scrollY;

  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('show', !expanded);
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menu.classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  if (!mainNav) return;
  window.addEventListener('scroll', () => {
    const currentTop = window.scrollY;
    if (currentTop < 80) {
      mainNav.classList.remove('is-fixed', 'is-visible');
    } else if (currentTop < scrollPos) {
      mainNav.classList.add('is-fixed', 'is-visible');
    } else {
      mainNav.classList.remove('is-visible');
      mainNav.classList.add('is-fixed');
    }
    scrollPos = currentTop;
  }, { passive: true });
});
