const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle?.addEventListener('click', () => {
  navMenu?.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu?.classList.remove('open');
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

window.addEventListener('scroll', () => {
  const fromTop = window.scrollY + 96;
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section instanceof HTMLElement) {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (fromTop >= top && fromTop < bottom) {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
});
