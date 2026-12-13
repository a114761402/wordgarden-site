/* Compact language dropdown shared by the homepage and the press page. */
(function (root) {
  'use strict';
  var NAMES = { en: 'English', nl: 'Nederlands', es: 'Español', zh: '中文' };
  var SHORT = { en: 'EN', nl: 'NL', es: 'ES', zh: '中文' };
  var LABEL = { en: 'Language', nl: 'Taal', es: 'Idioma', zh: '语言' };
  var ORDER = ['en', 'nl', 'es', 'zh'];
  var count = 0;

  function init(container, onChoose) {
    var id = 'lang-menu-' + (++count);
    var current = 'en';
    container.classList.add('lang-menu');
    container.textContent = '';

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'lang-menu-trigger';
    trigger.id = id + '-button';
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', id + '-list');
    var currentText = document.createElement('span');
    currentText.className = 'lang-menu-current';
    trigger.appendChild(currentText);
    trigger.insertAdjacentHTML('beforeend', '<svg class="lang-menu-chevron" width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" focusable="false"><path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');

    var list = document.createElement('div');
    list.className = 'lang-menu-list';
    list.id = id + '-list';
    list.setAttribute('role', 'menu');
    list.setAttribute('aria-labelledby', trigger.id);
    list.hidden = true;
    var items = ORDER.map(function (lang) {
      var item = document.createElement('button');
      item.type = 'button';
      item.setAttribute('role', 'menuitemradio');
      item.setAttribute('tabindex', '-1');
      item.dataset.lang = lang;
      item.lang = lang === 'zh' ? 'zh-Hans' : lang;
      item.textContent = NAMES[lang];
      list.appendChild(item);
      return item;
    });
    container.appendChild(trigger);
    container.appendChild(list);

    function isOpen() { return !list.hidden; }
    function focusItem(index) {
      var i = (index + items.length) % items.length;
      items[i].focus();
    }
    function open(focusIndex) {
      if (!isOpen()) {
        list.hidden = false;
        list.classList.remove('lang-menu-start');
        trigger.setAttribute('aria-expanded', 'true');
        var rect = list.getBoundingClientRect();
        if (rect.left < 8) list.classList.add('lang-menu-start');
      }
      focusItem(focusIndex == null ? ORDER.indexOf(current) : focusIndex);
    }
    function close(returnFocus) {
      if (!isOpen()) return;
      list.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (returnFocus) trigger.focus();
    }
    function choose(lang) {
      close(true);
      if (lang !== current) onChoose(lang);
    }

    trigger.addEventListener('click', function () {
      if (isOpen()) close(false); else open();
    });
    trigger.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') { event.preventDefault(); open(); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); open(isOpen() ? null : items.length - 1); }
      else if (event.key === 'Escape') close(true);
    });
    items.forEach(function (item, index) {
      item.addEventListener('click', function () { choose(item.dataset.lang); });
      item.addEventListener('keydown', function (event) {
        switch (event.key) {
          case 'ArrowDown': event.preventDefault(); focusItem(index + 1); break;
          case 'ArrowUp': event.preventDefault(); focusItem(index - 1); break;
          case 'Home': event.preventDefault(); focusItem(0); break;
          case 'End': event.preventDefault(); focusItem(items.length - 1); break;
          case 'Escape': event.preventDefault(); close(true); break;
          case 'Tab': close(false); break;
        }
      });
    });
    document.addEventListener('pointerdown', function (event) {
      if (isOpen() && !container.contains(event.target)) close(false);
    });
    container.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !container.contains(event.relatedTarget)) close(false);
    });

    function set(lang) {
      if (!NAMES[lang]) return;
      current = lang;
      currentText.textContent = SHORT[lang];
      trigger.setAttribute('aria-label', LABEL[lang] + ': ' + NAMES[lang] + (SHORT[lang] !== NAMES[lang] ? ' (' + SHORT[lang] + ')' : ''));
      items.forEach(function (item) {
        item.setAttribute('aria-checked', String(item.dataset.lang === lang));
      });
    }
    set(current);
    return { set: set, close: close };
  }

  root.WordGardenLanguageMenu = { init: init };
})(globalThis);
