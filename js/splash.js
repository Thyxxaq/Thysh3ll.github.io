(function () {
  var path = location.pathname.replace(/index\.html$/, '');
  if (path !== '/' && path !== '') return;
  if (document.getElementById('intro-splash')) return;

  var KEY = 'thy-intro-seen';
  try {
    if (sessionStorage.getItem(KEY)) return;
  } catch (e) { /* 隐私模式下忽略 */ }

  var splash = document.createElement('div');
  splash.id = 'intro-splash';
  splash.setAttribute('role', 'button');
  splash.setAttribute('tabindex', '0');
  splash.setAttribute('aria-label', '点击进入博客');
  splash.innerHTML =
    '<div class="intro-bg" style="background-image:url(\'/images/winter-bg.jpg\')"></div>' +
    '<div class="intro-mask"></div>' +
    '<div class="intro-inner">' +
    '<h1 class="intro-title">欢迎来到 THY 的博客</h1>' +
    '<p class="intro-hint">点击任意处</p>' +
    '</div>';

  document.body.appendChild(splash);
  document.body.classList.add('intro-lock');

  var started = false;
  var timer = null;

  function start() {
    if (started) return;
    started = true;
    splash.classList.add('intro-started');
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* 忽略 */ }
    timer = setTimeout(finish, 3600);
  }

  function finish() {
    clearTimeout(timer);
    splash.classList.add('intro-done');
    document.body.classList.remove('intro-lock');
    setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 1100);
  }

  splash.addEventListener('click', function () {
    if (started) finish();
    else start();
  });

  splash.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (started) finish();
      else start();
    }
  });
})();
