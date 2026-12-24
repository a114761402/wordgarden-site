/* Information pages (support, privacy, open data).
 * Support and privacy hold one section per language (#zh #en #nl #es). With JavaScript only one shows: the one named in
 * the address (#xx, then ?lang=xx), else the saved or browser language. html lang and the title follow it, and old
 * #zh/#en/#nl/#es links keep working (also when the hash changes). Without JavaScript all sections stay visible.
 * The language menu in the header switches section and remembers the choice; home links go straight to /<lang>/. */
(function () {
  var ok = ['zh', 'en', 'nl', 'es'];
  var sections = ok.map(function (id) { return document.getElementById(id); }).filter(function (s) { return s && s.tagName === 'SECTION'; });
  var baseTitle = document.title;
  function current() {
    var hash = location.hash.slice(1).toLowerCase();
    return WordGardenLanguage.resolve({
      query: ok.indexOf(hash) >= 0 ? hash : new URLSearchParams(location.search).get('lang'),
      saved: WordGardenLanguage.readSaved(),
      language: navigator.language
    });
  }
  function updateHome(language) {
    document.querySelectorAll('a.doc-brand').forEach(function (link) { link.href = '/' + language + '/'; });
  }
  var menuEl = document.getElementById('site-languages');
  var menu = menuEl && window.WordGardenLanguageMenu ? WordGardenLanguageMenu.init(menuEl, function (next) {
    WordGardenLanguage.remember(next);
    if (sections.length) { try { history.replaceState(null, '', location.pathname + '#' + next); } catch (e) {} }
    show(next);
  }) : null;
  function show(language) {
    updateHome(language);
    if (menu) menu.set(language);
    if (!sections.length) return;
    var shown = sections.filter(function (s) { return s.id === language; })[0] || sections[0];
    sections.forEach(function (s) { s.hidden = s !== shown; });
    // The rules between language sections only make sense when all four show.
    document.querySelectorAll('body > hr').forEach(function (hr) { hr.hidden = true; });
    document.documentElement.lang = shown.getAttribute('lang') || shown.id;
    var h1 = shown.querySelector('h1');
    document.title = h1 ? h1.textContent.trim() : baseTitle;
  }
  show(current());
  window.addEventListener('hashchange', function () { show(current()); scrollTo(0, 0); });
})();
