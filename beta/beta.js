(function () {
  'use strict';
  var T = {
    en: { get: 'Get the app', getLong: 'Get it on the App Store', h1: 'One word\nat a time.',
      lead: 'Word Garden shows you a word, then brings it back before you forget it. Try three.',
      fine: 'Free, no ads. iPhone, iPad, Mac and Apple Watch.', no: 'Not yet', yes: 'I know it', next: 'Next word',
      ok: 'I know it', miss: 'Not yet, comes back later', isNew: 'New word', again: 'Back again', done: 'Three words. Done.', doneP: 'That’s all there is to it. Ten a day grows a garden.',
      filmH: 'See it in use.', dayH: 'Ten new words a day.',
      steps: [['home', 'Your day is planned.', 'Open the app: today’s new words and reviews are waiting. Pick how many you want.'],
        ['card', 'Everything on one card.', 'Meaning, sound, a real sentence. For Dutch: de or het, the plural and the verb forms.'],
        ['miss', 'Forgot? It comes back.', 'A word you miss returns soon. A word you know waits longer each time.'],
        ['listen', 'Phone in your pocket.', 'Listen on a walk and answer with a nod. Gestures need AirPods with head tracking.'],
        ['done', 'Then you’re done.', 'No endless feed. Close it and come back tomorrow.']],
      famH: 'On every screen you own.', famP: 'Your words stay in step through your own iCloud. You study offline and without an account.',
      more: [['Look up', 'Search the dictionary as you type, even offline.'], ['Mac shortcut', 'Press ⇧⌥Space in any app to look up a word.'], ['Safari', 'Select a word on a page to see what it means.'],
        ['Widgets', 'Review a word from your Home Screen or desktop.'], ['CarPlay', 'Hear your words on the road.'], ['Ask AI', 'Ask about a word or a sentence. Needs internet; your question goes to Anthropic.']],
      langsH: 'What you can learn.', learn: ['English', 'Dutch', 'Chinese', 'Swedish'], from: ['in Chinese', 'in English, Chinese or Spanish', 'in English or Dutch', 'in English or Chinese'],
      endH: 'Start with ten words.', foot1: 'Use only when it is safe to do so.', foot2: 'Apple, iPhone, iPad, Mac, Apple Watch, AirPods and CarPlay are trademarks of Apple Inc.', full: 'All features', privacy: 'Privacy Policy', support: 'Support', open: 'Open data', famAlt: 'Word Garden on a MacBook, iPad, iPhone and Apple Watch', card: 'Try a word card',
      words: [['fiets', 'fits', 'bicycle; bike', 'de fiets · fietsen', 'Mijn *fiets* staat bij het station.', 'My bike is at the station.', 'nl'], ['春天', 'chūn tiān', 'spring', '', '*春天*的花开了。', 'The spring flowers are out.', 'zh-Hans'], ['gezellig', 'ɣəˈzɛləx', 'cosy; pleasant', '', 'Wat een *gezellig* café!', 'What a cosy café!', 'nl']] },
    nl: { get: 'Download', getLong: 'Download in de App Store', h1: 'Eén woord\ntegelijk.',
      lead: 'Word Garden laat je een woord zien en brengt het terug voordat je het vergeet. Probeer er drie.',
      fine: 'Gratis, zonder advertenties. iPhone, iPad, Mac en Apple Watch.', no: 'Nog niet', yes: 'Ken ik', next: 'Volgend woord',
      ok: 'Ken ik', miss: 'Nog niet, komt later terug', isNew: 'Nieuw woord', again: 'Daar is het weer', done: 'Drie woorden. Klaar.', doneP: 'Meer is het niet. Met tien per dag groeit je tuin.',
      filmH: 'Zo werkt het.', dayH: 'Tien nieuwe woorden per dag.',
      steps: [['home', 'Je dag staat klaar.', 'Open de app: je nieuwe woorden en herhalingen van vandaag liggen klaar. Jij kiest hoeveel.'],
        ['card', 'Alles op één kaart.', 'Betekenis, klank en een echte zin. Bij Chinees ook het pinyin.'],
        ['miss', 'Vergeten? Het komt terug.', 'Een gemist woord komt snel terug. Een woord dat je kent wacht steeds langer.'],
        ['listen', 'Telefoon in je zak.', 'Luister tijdens een wandeling en antwoord met een knik. Daarvoor heb je AirPods met hoofdtracking nodig.'],
        ['done', 'En dan ben je klaar.', 'Geen eindeloze lijst. Sluit de app en kom morgen terug.']],
      famH: 'Op al je schermen.', famP: 'Je woorden worden gesynchroniseerd via je eigen iCloud. Leren kan offline en zonder account.',
      more: [['Opzoeken', 'Zoek in het woordenboek terwijl je typt, ook offline.'], ['Sneltoets op de Mac', 'Druk in elke app op ⇧⌥Spatie om een woord op te zoeken.'], ['Safari', 'Selecteer een woord op een pagina en zie wat het betekent.'],
        ['Widgets', 'Herhaal een woord vanaf je beginscherm of bureaublad.'], ['CarPlay', 'Hoor je woorden onderweg.'], ['Vraag de AI', 'Stel een vraag over een woord of zin. Internet nodig; je vraag gaat naar Anthropic.']],
      langsH: 'Wat je kunt leren.', learn: ['Chinees', 'Engels', 'Nederlands', 'Zweeds'], from: ['in het Nederlands of Engels', 'in het Chinees', 'in het Engels, Chinees of Spaans', 'in het Engels of Chinees'],
      endH: 'Begin met tien woorden.', foot1: 'Gebruik de app alleen als het veilig is.', foot2: 'Apple, iPhone, iPad, Mac, Apple Watch, AirPods en CarPlay zijn handelsmerken van Apple Inc.', full: 'Alle functies', privacy: 'Privacyverklaring', support: 'Ondersteuning', open: 'Open data', famAlt: 'Word Garden op een MacBook, iPad, iPhone en Apple Watch', card: 'Probeer een woordkaart',
      words: [['春天', 'chūn tiān', 'lente', '', '*春天*的花开了。', 'De lentebloemen bloeien.', 'zh-Hans'], ['朋友', 'péng you', 'vriend', '', '他是我的好*朋友*。', 'Hij is een goede vriend van me.', 'zh-Hans'], ['散步', 'sàn bù', 'wandelen', '', '我们在河边*散步*。', 'We wandelen langs de rivier.', 'zh-Hans']] },
    es: { get: 'Descargar', getLong: 'Descargar en el App Store', h1: 'Palabra\na palabra.',
      lead: 'Word Garden te enseña una palabra y te la vuelve a mostrar antes de que la olvides. Prueba tres.',
      fine: 'Gratis y sin anuncios. iPhone, iPad, Mac y Apple Watch.', no: 'Todavía no', yes: 'Lo sé', next: 'Siguiente palabra',
      ok: 'Lo sé', miss: 'Todavía no, volverá luego', isNew: 'Palabra nueva', again: 'Aquí está otra vez', done: 'Tres palabras. Listo.', doneP: 'Eso es todo. Con diez al día crece un jardín.',
      filmH: 'Míralo en uso.', dayH: 'Diez palabras nuevas al día.',
      steps: [['home', 'Tu día, ya planificado.', 'Abre la app: te esperan las palabras nuevas y los repasos de hoy. Tú eliges cuántas.'],
        ['card', 'Todo en una tarjeta.', 'Significado, sonido y una frase real. En neerlandés: de o het, el plural y las formas del verbo.'],
        ['miss', '¿La olvidaste? Vuelve.', 'La palabra que fallas regresa pronto. La que sabes espera cada vez más.'],
        ['listen', 'El móvil, en el bolsillo.', 'Escucha mientras paseas y responde asintiendo. Requiere AirPods con seguimiento de la cabeza.'],
        ['done', 'Y ya está.', 'Sin listas infinitas. Cierra la app y vuelve mañana.']],
      famH: 'En todas tus pantallas.', famP: 'Tus palabras se sincronizan con tu propio iCloud. Estudias sin conexión y sin cuenta.',
      more: [['Buscar', 'Consulta el diccionario mientras escribes, también sin conexión.'], ['Atajo en el Mac', 'Pulsa ⇧⌥Espacio en cualquier app para buscar una palabra.'], ['Safari', 'Selecciona una palabra en una página y mira qué significa.'],
        ['Widgets', 'Repasa una palabra desde la pantalla de inicio o el escritorio.'], ['CarPlay', 'Escucha tus palabras en la carretera.'], ['Pregunta a la IA', 'Pregunta por una palabra o una frase. Necesita internet; tu pregunta se envía a Anthropic.']],
      langsH: 'Qué puedes aprender.', learn: ['Neerlandés', 'Inglés', 'Chino', 'Sueco'], from: ['en español, inglés o chino', 'en chino', 'en inglés o neerlandés', 'en inglés o chino'],
      endH: 'Empieza con diez palabras.', foot1: 'Usa la app solo cuando sea seguro.', foot2: 'Apple, iPhone, iPad, Mac, Apple Watch, AirPods y CarPlay son marcas comerciales de Apple Inc.', full: 'Todas las funciones', privacy: 'Política de privacidad', support: 'Soporte', open: 'Datos abiertos', famAlt: 'Word Garden en un MacBook, iPad, iPhone y Apple Watch', card: 'Prueba una tarjeta',
      words: [['fiets', 'fits', 'bicicleta; bici', 'de fiets · fietsen', 'Mijn *fiets* staat bij het station.', 'Mi bici está en la estación.', 'nl'], ['gezellig', 'ɣəˈzɛləx', 'acogedor; agradable', '', 'Wat een *gezellig* café!', '¡Qué café tan acogedor!', 'nl'], ['huis', 'ɦœys', 'casa', 'het huis · huizen', 'Ons *huis* is klein.', 'Nuestra casa es pequeña.', 'nl']] },
    zh: { get: '下载', getLong: '在 App Store 下载', h1: '一次，\n只记一个词。',
      lead: '单词花园给你看一个词，赶在你忘掉之前，再让它回来。先试三个。',
      fine: '免费，没有广告。支持 iPhone、iPad、Mac 和 Apple Watch。', no: '想不起', yes: '记得', next: '下一个',
      ok: '记得', miss: '想不起，之后再复习', isNew: '新词', again: '它又回来了', done: '三个词，学完了。', doneP: '就这么简单。每天十个，花园会慢慢长起来。',
      filmH: '看看它怎么用。', dayH: '一天十个新词。',
      steps: [['home', '今天学什么，已经排好。', '打开就能看到今天的新词和复习，学多少由你定。'],
        ['card', '一张卡，全看完。', '释义、发音、例句都在卡上。学荷兰语时，de 或 het、复数和动词变化也在。'],
        ['miss', '忘了？它会回来。', '想不起的词，很快再出现；记得的词，隔得越来越久。'],
        ['listen', '手机放口袋里。', '散步时听着背，点头就能答题。需要支持头部追踪的 AirPods。'],
        ['done', '学完，就是学完。', '没有刷不完的列表。放下手机，明天再来。']],
      famH: '你的每块屏幕都能学。', famP: '词和进度通过你自己的 iCloud 同步。没网也能学，不用注册账号。',
      more: [['查词', '边输入边出结果，没网也能查。'], ['Mac 快捷键', '在任何 App 里按 ⇧⌥空格，马上查词。'], ['Safari', '在网页上选中一个词，就能看到意思。'],
        ['小组件', '在主屏幕或桌面上直接复习一个词。'], ['CarPlay', '开车路上听单词。']],
      langsH: '可以学这些语言。', learn: ['英语', '荷兰语', '瑞典语', '中文'], from: ['用中文学', '用中文、英语或西班牙语学', '用中文或英语学', '用英语或荷兰语学'],
      endH: '从十个词开始。', foot1: '请在安全的情况下使用。', foot2: 'Apple、iPhone、iPad、Mac、Apple Watch、AirPods、CarPlay 是 Apple Inc. 的商标。', full: '全部功能', privacy: '隐私政策', support: '支持', open: '开放数据', famAlt: '单词花园在 MacBook、iPad、iPhone 和 Apple Watch 上', card: '试一张词卡',
      words: [['wander', 'ˈwɒndə', 'v. 漫步；闲逛', '', 'We *wander* through the old town.', '我们漫步穿过老城。', 'en'], ['undergo', 'ˌʌndəˈɡəʊ', 'v. 经历；接受', 'undergoes · underwent · undergone', 'Cities *undergo* great changes.', '城市会经历巨大的变化。', 'en'], ['breeze', 'briːz', 'n. 微风', '', 'A cool *breeze* came in.', '吹进来一阵凉风。', 'en']] }
  };
  var $ = function (id) { return document.getElementById(id); };
  var wide = matchMedia('(min-width:861px)'), lang = 'en', t = T.en, watch = null;

  /* The plant beside the card: one stage per answer. */
  function plant(stage) {
    var h = [0, 46, 88, 128, 150][stage], o = '<ellipse cx="0" cy="0" rx="62" ry="12" fill="#e6d3b4"/>';
    if (!stage) { $('plant').innerHTML = o + '<ellipse cx="0" cy="-7" rx="13" ry="9" fill="#6b4a2c"/>'; return; }
    o += '<g><path d="M0 0q-6 ' + -h / 2 + ' 0 ' + -h + '" stroke="#3f8a4d" stroke-width="7" stroke-linecap="round" fill="none"/>';
    for (var k = 0; k < stage && k < 3; k++) {
      var y = -h + 4 + k * 40, z = .62 + k * .12, d = 'd="M0 0C10 -26 42 -34 66 -20C52 6 22 14 0 0Z"';
      o += '<path transform="translate(0 ' + y + ') scale(' + z + ')" ' + d + ' fill="#62ab66"/><path transform="translate(0 ' + (y + (k ? 14 : 0)) + ') scale(' + -z + ' ' + z + ')" ' + d + ' fill="#4f9a58"/>';
    }
    if (stage === 4) {
      for (var p = 0; p < 6; p++) o += '<ellipse cx="0" cy="-17" rx="9" ry="14" transform="translate(0 ' + (-h - 10) + ') rotate(' + p * 60 + ')" fill="#f2b8a0"/>';
      o += '<circle cx="0" cy="' + (-h - 10) + '" r="9" fill="#f3d27a"/>';
    }
    $('plant').innerHTML = o + '</g>';
  }

  /* The card: the same rule as the app, a missed word comes back before the round ends. */
  var queue, at, shown, known;
  function start() { queue = t.words.map(function (w) { return { w: w, back: false }; }); at = 0; known = 0; plant(0); ask(); }
  function button(el, label, fn) { el.textContent = label; el.onclick = fn; el.hidden = false; }
  function ask() {
    var q = queue[at], w = q.w; shown = false;
    $('card').classList.remove('open'); $('answer').hidden = true;
    $('status').className = 'status'; $('status').textContent = q.back ? t.again : t.isNew;
    $('term').textContent = w[0]; $('term').lang = w[6]; $('ipa').textContent = w[1];
    button($('no'), t.no, function () { reveal(false); }); button($('yes'), t.yes, function () { reveal(true); });
  }
  function reveal(ok) {
    var q = queue[at], w = q.w, held = document.activeElement === $('no'); shown = true;
    $('card').classList.add('open'); $('answer').hidden = false;
    $('status').className = 'status ' + (ok ? 'ok' : 'miss'); $('status').textContent = ok ? t.ok : t.miss;
    $('meaning').textContent = w[2]; $('forms').textContent = w[3]; $('forms').lang = w[6];
    $('ex').lang = w[6]; $('ex').textContent = '';
    w[4].split('*').forEach(function (part, i) { var n = document.createElement(i % 2 ? 'b' : 'span'); n.textContent = part; $('ex').appendChild(n); });
    $('tr').textContent = w[5];
    if (ok) { known++; plant(Math.min(known, 3)); } else queue.push({ w: w, back: true });
    $('no').hidden = true; button($('yes'), t.next, function () { at++; if (at < queue.length) ask(); else finish(); });
    if (held) $('yes').focus();   // the pressed button goes away: the keyboard stays on the card
  }
  function finish() {
    plant(4); $('card').classList.add('open'); $('answer').hidden = true; $('status').textContent = '';
    $('term').textContent = ''; $('ipa').textContent = '';
    var box = $('term'); box.lang = document.documentElement.lang; box.textContent = t.done; box.style.fontSize = '32px'; box.style.marginTop = '86px';
    $('ipa').textContent = t.doneP; $('no').hidden = true; button($('yes'), t.getLong, function () { location.href = 'https://apps.apple.com/app/id6821732641'; });
  }

  function film() {
    var v = $('film'), kind = wide.matches ? 'wide' : 'tall', src = 'media/' + lang + '/film-' + kind + '.mp4';
    if (v.dataset.now === src) return;
    v.dataset.now = src; v.pause(); v.poster = 'media/' + lang + '/film-' + kind + '.jpg'; v.src = src; v.load();
  }
  function steps() {
    var list = $('steps'), stage = document.querySelector('.stage'); list.textContent = ''; stage.textContent = '';
    if (watch) watch.disconnect();
    watch = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) stage.querySelectorAll('img').forEach(function (m, i) { m.classList.toggle('on', i === +e.target.dataset.i); }); });
    }, { rootMargin: '-48% 0px -48% 0px' });
    t.steps.forEach(function (s, i) {
      var url = 'media/' + lang + '/' + s[0] + '.webp', li = document.createElement('li'), h = document.createElement('h3'), p = document.createElement('p'), a = new Image(), b = new Image();
      [a, b].forEach(function (m) { m.loading = 'lazy'; m.decoding = 'async'; m.width = 735; m.height = 1500; m.src = url; });
      a.alt = s[1]; b.alt = ''; b.className = i ? '' : 'on'; h.textContent = s[1]; p.textContent = s[2]; li.dataset.i = i;
      li.append(a, h, p); list.appendChild(li); stage.appendChild(b); watch.observe(li);
    });
    list.scrollLeft = 0;
  }
  function apply(next) {
    lang = next; t = T[lang]; document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.title = lang === 'zh' ? '单词花园' : 'Word Garden Daily';
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t[e.dataset.t]; });
    document.querySelectorAll('[data-page]').forEach(function (a) { a.href = a.dataset.page + '?lang=' + lang + (a.dataset.page === '/' ? '' : '#' + lang); });
    document.querySelector('meta[name=description]').content = t.lead;
    document.querySelector('.brand span').textContent = lang === 'zh' ? '单词花园' : 'Word Garden';
    $('card').setAttribute('aria-label', t.card); $('term').style.cssText = '';
    var base = 'media/' + lang + '/family-'; $('fam-wide').srcset = base + 'wide.webp'; $('fam').src = base + 'tall.webp'; $('fam').alt = t.famAlt;
    $('more').textContent = ''; t.more.forEach(function (m) { var li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = m[0]; s.textContent = m[1]; li.append(b, s); $('more').appendChild(li); });
    $('pairs').textContent = ''; t.learn.forEach(function (l, i) { var d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = l; b.textContent = t.from[i]; d.append(a, b); $('pairs').appendChild(d); });
    steps(); film(); start();
  }
  var L = window.WordGardenLanguage, menu = window.WordGardenLanguageMenu;
  var first = L.resolve({ query: new URLSearchParams(location.search).get('lang'), saved: L.readSaved(), language: navigator.language });
  var control = menu.init($('lang'), function (l) { L.remember(l); history.replaceState(null, '', '?lang=' + l); apply(l); if (control && control.set) control.set(l); });
  if (control && control.set) control.set(first);
  apply(first);
  wide.addEventListener('change', film);
  new IntersectionObserver(function (es) { document.body.classList.toggle('below', !es[es.length - 1].isIntersecting); }, { rootMargin: '-60px 0px 0px 0px' }).observe(document.querySelector('.hero'));
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || !$('card').matches(':hover') && !$('card').parentNode.contains(document.activeElement)) return;
    if (e.key === 'ArrowLeft' && !shown) { e.preventDefault(); $('no').click(); } else if (e.key === 'ArrowRight' && at < queue.length) { e.preventDefault(); $('yes').click(); }
  });
})();
