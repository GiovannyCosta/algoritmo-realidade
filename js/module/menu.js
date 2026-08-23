export function inicializarMenu() {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const topButton = document.querySelector('.back-to-top');
  if (!button || !nav) return;

  const fechar = () => {
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
    button.setAttribute('aria-expanded', 'false');
  };
  const alternar = () => {
    const aberto = button.getAttribute('aria-expanded') === 'true';
    aberto
      ? fechar()
      : (nav.classList.add('open'),
        document.body.classList.add('menu-open'),
        button.setAttribute('aria-expanded', 'true'),
        nav.querySelector('a')?.focus());
  };
  button.addEventListener('click', alternar);
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', fechar));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      fechar();
      button.focus();
    }
  });
  addEventListener('resize', () => {
    if (innerWidth > 960) fechar();
  });
  addEventListener('scroll', () => topButton?.classList.toggle('visible', scrollY > 600), {
    passive: true,
  });
  topButton?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => link.removeAttribute('aria-current'));
          nav.querySelector(`a[href="#${entry.target.id}"]`)?.setAttribute('aria-current', 'true');
        }
      }),
    { rootMargin: '-25% 0px -65%' },
  );
  sections.forEach((section) => observer.observe(section));
}
