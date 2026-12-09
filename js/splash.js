(function () {
  var splash = document.getElementById('intro-splash');
  if (!splash) return;

  var KEY = 'thy-intro-seen';

  try {
    if (sessionStorage.getItem(KEY)) {
      splash.parentNode.removeChild(splash);
      return;
    }
  } catch (e) { /* 隐私模式下忽略 */ }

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
