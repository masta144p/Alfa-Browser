// Release uploads update the home page. Keep working HTML links if it is unavailable.
(() => {
  const buttons = document.querySelectorAll('a[data-build]');
  if (!buttons.length || location.protocol === 'file:') return;
  const platform = buttons[0].dataset.build;
  const home = new URL(buttons[0].href);
  if (home.origin !== location.origin) return;
  home.hash = '';
  fetch(home, {credentials: 'omit', mode: 'same-origin', cache: 'no-cache'})
    .then(r => r.ok ? r.text() : '')
    .then(html => {
      // Parse in a template so that images, scripts and video on the home page stay inert.
      const tpl = document.createElement('template');
      tpl.innerHTML = html;
      const a = tpl.content.querySelector('#download a.dl[href$=".' + platform + '"]');
      if (!a) return;
      const url = new URL(a.getAttribute('href'));
      const expected = platform === 'exe' ? /^Alfa-Setup-[\d.]+\.exe$/ : /^Alfa-Android-[\d.]+\.apk$/;
      if (url.origin !== 'https://github.com' || url.username || url.password || url.search || url.hash ||
          !/^\/masta144p\/Alfa-Browser\/releases\/download\/[A-Za-z0-9._-]+\/[^/]+$/.test(url.pathname) ||
          !expected.test(url.pathname.split('/').pop())) return;
      for (const link of buttons) link.href = url.href;
    }).catch(() => {});
})();
