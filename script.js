(function () {
  var FACTS = {
    legacy: {
      title: 'Наследие Кайлена',
      text: 'Спустя поколения гробницу Майка Тэра нашёл его правнук Кайлен. Вместе с прахом и световыми мечами юноша унаследовал не титул — а вопрос, на который прадед искал ответ всю жизнь: можно ли удержать баланс, не уничтожая одну из сторон. Клинки всё ещё отзывались на касание Силы.'
    },
    order: {
      title: 'Орден Двенадцати',
      text: 'Скрывшись от джедаев и ситхов, Майк нашёл мир под властью тирана. Свергнув его, он остался править — не ради трона, а ради тех, кого некому было защищать. Двенадцать гвардейцев, обученных по его методике, стали ядром маленького ордена без храмов и догм.'
    },
    tomb: {
      title: 'Гробница',
      text: 'Майк прожил долгую жизнь и был погребён со всеми почестями вместе со своими световыми мечами. Место держали в тайне. Когда Кайлен открыл склеп, воздух внутри будто всё ещё дрожал от Силы.'
    },
    balance: {
      title: 'Истинный баланс',
      text: 'Майк лоялен Ордену, но видит яснее многих: джедаи и ситхи стремятся уничтожить друг друга. Война с Вечной Империей доказала — вместе они сильнее. Он хочет не победы одной стороны, а равновесия.'
    }
  };

  var PLANETS = {
    nar: {
      img: 'planets/nar-shaddaa.jpg',
      tag: 'ПЛАНЕТА-ГОРОД',
      name: 'Нар-Шаддаа',
      sub: 'Луна контрабандистов · Миры Хатов',
      desc: 'Экуменополис — вся поверхность покрыта вертикальным городом. Огни ночной стороны видны из космоса. Грязный двойник Корусанта: доки, небоскрёбы, трущобы между башнями. Здесь Майк родился и впервые коснулся Силы, защищая мать.',
      meta: ['Hutt Space', 'Луна Нал-Хатты', 'Городской мир']
    },
    tython: {
      img: 'planets/tython.jpg',
      tag: 'КОЛЫБЕЛЬ СИЛЫ',
      name: 'Тайтон',
      sub: 'Deep Core · Родина джедаев',
      desc: 'Зелёный мир, насыщенный Силой: леса, горы, равнины и древние храмы. Здесь Майк учился у Катерины Шторм, получил клинок и впервые сражался — когда рыцари Закуула ударили по Тайтону.',
      meta: ['Deep Core', 'Орден джедаев', 'Леса и горы']
    },
    korriban: {
      img: 'planets/korriban.jpg',
      tag: 'МИР ГРОБНИЦ',
      name: 'Коррибан',
      sub: 'Морабанд · Outer Rim',
      desc: 'Красные пустыни и гробницы древних лордов ситхов. Майк участвовал в освобождении планеты от Закуула. Здесь казнь дроида Леди Печали потрясла его — и здесь его схватили ситхи.',
      meta: ['Outer Rim', 'Ситхи', 'Пустыня']
    },
    dromund: {
      img: 'planets/dromund-kaas.jpg',
      tag: 'СТОЛИЦА ТЬМЫ',
      name: 'Дромунд-Каас',
      sub: 'Sith Worlds · Штормовой мир',
      desc: 'Джунгли под вечными штормами, город Каас как крепость. Сюда увезли Майка, Рэкера и Кела. Ситхи пытались сломать его волю — он не убил гранд-мастера.',
      meta: ['Sith Worlds', 'Джунгли', 'Штормы']
    },
    ilum: {
      img: 'planets/ilum.jpg',
      tag: 'СВЯЩЕННЫЙ ЛЁД',
      name: 'Илум',
      sub: 'Unknown Regions · Кайбер',
      desc: 'Почти целиком покрыт льдом. Под поверхностью — пещеры кайбер-кристаллов. Здесь Майк прошёл проверку на рыцарство: дух Силы отсёк ему голень, но рыцарь победил иллюзии. Позже на Илуме погиб Козарт.',
      meta: ['Unknown Regions', 'Лёд', 'Кайбер']
    },
    ordo: {
      img: 'planets/ordo.jpg',
      tag: 'МАНДАЛОРСКИЙ МИР',
      name: 'Ордо',
      sub: 'Пустыня клана Ордо',
      desc: 'Бесплодная пустыня с тонкой полосой жизни у экватора. Сюда ситхи вызвали Майка — и здесь он узнал о двух сёстрах в ордене ситхов и о смерти матери от руки отца.',
      meta: ['Mandalore sector', 'Пустыня', 'Клан Ордо']
    },
    naboo: {
      img: 'planets/naboo.jpg',
      tag: 'УБЕЖИЩЕ',
      name: 'Набу',
      sub: 'Mid Rim · Мир озёр',
      desc: 'Зелёные континенты и синие океаны. После гибели сестёр Майк увёз их детей на Набу: няня, охрана, кров. С этого мира началось его сомнение в правоте Ордена.',
      meta: ['Mid Rim', 'Океаны', 'Убежище']
    }
  };

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ===== COOL STAR / NEBULA CANVAS ===== */
  function initBg() {
    var canvas = document.getElementById('bgCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var w, h, stars = [], dust = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (var i = 0; i < 180; i++) {
      stars.push({
        x: Math.random() * 2000,
        y: Math.random() * 1200,
        z: Math.random() * 0.8 + 0.2,
        s: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.6 + 0.2
      });
    }
    for (var j = 0; j < 40; j++) {
      dust.push({
        x: Math.random() * 2000,
        y: Math.random() * 1200,
        r: Math.random() * 80 + 40,
        a: Math.random() * 0.04 + 0.015,
        vx: (Math.random() - 0.5) * 0.08,
        vy: (Math.random() - 0.5) * 0.05,
        c: Math.random() > 0.5 ? '80,140,220' : '120,80,180'
      });
    }

    var t = 0;
    function frame() {
      t += 0.003;
      ctx.clearRect(0, 0, w, h);

      dust.forEach(function (d) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -100) d.x = w + 100;
        if (d.x > w + 100) d.x = -100;
        if (d.y < -100) d.y = h + 100;
        if (d.y > h + 100) d.y = -100;
        var g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r);
        g.addColorStop(0, 'rgba(' + d.c + ',' + d.a + ')');
        g.addColorStop(1, 'rgba(' + d.c + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });

      stars.forEach(function (s) {
        var px = (s.x / 2000) * w;
        var py = (s.y / 1200) * h;
        var tw = 0.5 + 0.5 * Math.sin(t * 3 + s.x);
        ctx.fillStyle = 'rgba(220,235,255,' + (s.a * tw) + ')';
        ctx.beginPath();
        ctx.arc(px, py, s.s * s.z, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(frame);
    }
    frame();
  }

  /* ===== OPTIONAL USER MP3 ===== */
  var audio = null;
  var audioOn = false;
  var currentSrc = '';

  function setChapterAudio(section) {
    if (!audio || !section) return;
    var src = section.getAttribute('data-music') || '';
    var label = section.getAttribute('data-music-label') || '—';
    var nameEl = document.getElementById('audioChapterName');
    var hintEl = document.getElementById('audioHint');
    if (nameEl) nameEl.textContent = label;
    if (!src) {
      if (hintEl) hintEl.textContent = 'положи mp3 в music/';
      return;
    }
    if (src !== currentSrc) {
      currentSrc = src;
      audio.src = src;
      audio.load();
      fetch(src, { method: 'HEAD' }).then(function (r) {
        if (hintEl) hintEl.textContent = r.ok ? (audioOn ? 'играет' : 'готово') : 'файл не найден';
        if (r.ok && audioOn) audio.play().catch(function () {});
      }).catch(function () {
        if (hintEl) hintEl.textContent = 'файл не найден';
      });
    }
  }

  function toggleAudio() {
    if (!audio) return;
    var btn = document.getElementById('audioToggle');
    var hint = document.getElementById('audioHint');
    if (audio.paused) {
      audio.volume = 0.45;
      audio.play().then(function () {
        audioOn = true;
        if (btn) btn.classList.add('on');
        if (hint) hint.textContent = 'играет';
      }).catch(function () {
        if (hint) hint.textContent = 'нет файла · music/ch0.mp3…';
      });
    } else {
      audio.pause();
      audioOn = false;
      if (btn) btn.classList.remove('on');
      if (hint) hint.textContent = 'пауза';
    }
  }

  function showPlanet(id) {
    var p = PLANETS[id];
    if (!p) return;
    var img = document.getElementById('planetImg');
    if (img) {
      img.style.opacity = '0';
      setTimeout(function () {
        img.src = p.img;
        img.onload = function () { img.style.opacity = '1'; };
        img.style.opacity = '1';
      }, 120);
    }
    var tag = document.getElementById('planetTag');
    var name = document.getElementById('planetName');
    var sub = document.getElementById('planetSub');
    var desc = document.getElementById('planetDesc');
    var meta = document.getElementById('planetMeta');
    if (tag) tag.textContent = p.tag;
    if (name) name.textContent = p.name;
    if (sub) sub.textContent = p.sub;
    if (desc) desc.textContent = p.desc;
    if (meta) {
      meta.innerHTML = p.meta.map(function (m) { return '<span>' + m + '</span>'; }).join('');
    }
    document.querySelectorAll('.thumb').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-id') === id);
    });
  }

  ready(function () {
    initBg();
    audio = document.getElementById('chapterAudio');
    if (audio) { audio.loop = true; audio.volume = 0.45; }

    var beginBtn = document.getElementById('beginBtn');
    var gate = document.getElementById('gate');
    var codex = document.getElementById('codex');
    var pathNav = document.getElementById('pathNav');
    var dock = document.getElementById('audioDock');

    function openPath() {
      if (codex) codex.hidden = false;
      if (pathNav) pathNav.hidden = false;
      if (dock) dock.classList.add('visible');
      if (gate) {
        gate.style.transition = 'opacity 0.55s';
        gate.style.opacity = '0';
        setTimeout(function () {
          gate.style.display = 'none';
          window.scrollTo({ top: 0 });
          setChapterAudio(document.getElementById('ch0'));
          // ensure planets image visible
          var img = document.getElementById('planetImg');
          if (img) img.style.opacity = '1';
        }, 550);
      }
    }
    if (beginBtn) beginBtn.addEventListener('click', openPath);

    var pathNodes = document.querySelectorAll('.path-node');
    pathNodes.forEach(function (n) {
      n.addEventListener('click', function () {
        var id = n.getAttribute('data-ch');
        var el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (el.classList.contains('ch') || el.id === 'planets') setChapterAudio(el);
        }
        pathNodes.forEach(function (x) { x.classList.remove('active'); });
        n.classList.add('active');
      });
    });

    var chapters = document.querySelectorAll('.ch[id]');
    function spy() {
      var y = window.scrollY + window.innerHeight * 0.28;
      var cur = null;
      chapters.forEach(function (ch) {
        if (ch.offsetTop <= y) cur = ch;
      });
      if (cur) {
        pathNodes.forEach(function (n) {
          n.classList.toggle('active', n.getAttribute('data-ch') === cur.id);
        });
        setChapterAudio(cur);
      }
    }
    window.addEventListener('scroll', spy, { passive: true });

    // Holocrons
    var panel = document.getElementById('holoPanel');
    var holoTitle = document.getElementById('holoTitle');
    var holoText = document.getElementById('holoText');
    document.querySelectorAll('.holocron').forEach(function (h) {
      h.addEventListener('click', function () {
        var fact = FACTS[h.getAttribute('data-fact')];
        if (!fact || !panel) return;
        document.querySelectorAll('.holocron').forEach(function (x) { x.classList.remove('open'); });
        h.classList.add('open');
        holoTitle.textContent = fact.title;
        holoText.textContent = fact.text;
        panel.hidden = false;
      });
    });
    var holoClose = document.getElementById('holoClose');
    if (holoClose) {
      holoClose.addEventListener('click', function () {
        if (panel) panel.hidden = true;
        document.querySelectorAll('.holocron').forEach(function (x) { x.classList.remove('open'); });
      });
    }

    // Planets
    document.querySelectorAll('.thumb').forEach(function (t) {
      t.addEventListener('click', function () {
        showPlanet(t.getAttribute('data-id'));
      });
    });

    var audioBtn = document.getElementById('audioToggle');
    if (audioBtn) audioBtn.addEventListener('click', toggleAudio);

    var toTop = document.getElementById('toTop');
    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });
})();
