const STORAGE_KEY = 'algoritmo-realidade-theme';

export function inicializarTema() {
  const button = document.querySelector('.theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!button) return;

  const aplicar = (tema) => {
    document.documentElement.dataset.theme = tema;
    const claro = tema === 'light';
    button.setAttribute('aria-pressed', String(claro));
    button.setAttribute('aria-label', claro ? 'Ativar tema escuro' : 'Ativar tema claro');
    if (metaTheme) metaTheme.content = claro ? '#ffffff' : '#101010';
  };

  button.addEventListener('click', () => {
    const novoTema = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    aplicar(novoTema);
    try {
      localStorage.setItem(STORAGE_KEY, novoTema);
    } catch (_) {}
  });
  aplicar(document.documentElement.dataset.theme || 'dark');
}
