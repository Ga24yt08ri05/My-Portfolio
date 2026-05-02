const navLinks = document.querySelectorAll('.site-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({ top: target.offsetTop - 24, behavior: 'smooth' });
    }
  });
});

const currentYear = new Date().getFullYear();
const footer = document.querySelector('footer');
if (footer) {
  const copyright = document.createElement('p');
  copyright.style.marginTop = '1.2rem';
  copyright.style.color = '#7a6658';
  copyright.textContent = `Portfolio built for Gayatri Sengar • ${currentYear}`;
  footer.appendChild(copyright);
}
