document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });

  document.querySelectorAll('#nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      menuToggle.classList.remove('active');
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const paragraphs = document.querySelectorAll('p');

  const revealOnScroll = () => {
    const windowBottom = window.innerHeight;

    paragraphs.forEach(p => {
      const top = p.getBoundingClientRect().top;
      if (top < windowBottom - 50) {
        p.classList.add('scroll-visible');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  window.addEventListener('load', revealOnScroll);
});
