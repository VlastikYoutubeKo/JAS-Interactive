/* J.A.S. Interactive — small progressive enhancements. No dependencies.
 * - Nav: a hairline appears once the page scrolls.
 * - Reveal: sections fade up as they enter the viewport.
 * - MintOS 27 page: the highlights reel and the roadmap timeline.
 * - MintDE page: the light and dark switch and the battery demo.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var IS_CS = document.documentElement.lang === 'cs';

  /* ---------- Navigation ---------- */

  var nav = document.getElementById('nav');

  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 4);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */

  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- MintOS 27 roadmap ---------- */

  var PHASES_EN = [
    {
      name: 'Preparation',
      current: false,
      state: 'Done',
      goal: 'Write the plan and settle the big decisions.',
      check: 'A place to build the image is chosen.',
      note: ''
    },
    {
      name: 'Arch base',
      current: false,
      state: 'Done',
      goal: 'Build the Arch image and boot it.',
      check: 'The image boots, calls itself MintOS 27 and installs software with signatures checked.',
      note: ''
    },
    {
      name: 'MintDE 6.0',
      current: true,
      state: 'In progress',
      goal: 'Boot straight into our own desktop.',
      check: 'The image boots into MintDE, the desktop matches the design, and Restart and Shut Down work.',
      note: 'It runs in virtual machines, and the alpha met its first real laptop. Beta 1 brings the new look.'
    },
    {
      name: 'MintOS apps',
      current: false,
      state: 'In progress',
      goal: 'Give the desktop apps that feel like one family.',
      check: 'Every app in the Dock opens and does its job, and the top bar shows its menus.',
      note: 'The Store, Settings, Clock, Weather, Music and Calculator are our own. Text Editor, Photos, Documents, Archives and Screenshot are KDE apps in a MintOS skin. A browser of our own comes next.'
    },
    {
      name: 'Polish',
      current: false,
      state: 'In progress',
      goal: 'Glass, Dock dots, light and dark.',
      check: 'The Dock blurs what is behind it. Light and dark switch from Settings.',
      note: 'All of it works, and beta 1 adds the light look, the side panel and the Control Centre.'
    },
    {
      name: 'Install',
      current: false,
      state: 'In progress',
      goal: 'Put MintOS on a disk and keep it up to date.',
      check: 'The image installs to an empty virtual disk and boots from it. Updates come from the MintOS repository.',
      note: 'Beta 1 installs to a disk, tested on virtual ones so far. For now, a newer version means installing again.'
    },
    {
      name: 'Release 27.0',
      current: false,
      state: 'Planned',
      goal: 'An image for everyone.',
      check: 'The checksum, release notes and licences are published with it.',
      note: ''
    }
  ];

  var PHASES_CS = [
    {
      name: 'Příprava',
      current: false,
      state: 'Hotovo',
      goal: 'Napsat plán a rozhodnout velké věci.',
      check: 'Je vybráno místo, kde se obraz sestavuje.',
      note: ''
    },
    {
      name: 'Základ Arch',
      current: false,
      state: 'Hotovo',
      goal: 'Sestavit obraz na Archi a spustit ho.',
      check: 'Obraz se spustí, hlásí se jako MintOS 27 a instaluje software s ověřenými podpisy.',
      note: ''
    },
    {
      name: 'MintDE 6.0',
      current: true,
      state: 'Probíhá',
      goal: 'Nastartovat rovnou do vlastního desktopu.',
      check: 'Obraz se spustí do MintDE, plocha odpovídá návrhu a funguje Restartovat i Vypnout.',
      note: 'Běží ve virtuálních strojích a alfa má za sebou první skutečný notebook. Beta 1 přináší nový vzhled.'
    },
    {
      name: 'Aplikace',
      current: false,
      state: 'Probíhá',
      goal: 'Dát desktopu aplikace, které působí jako jedna rodina.',
      check: 'Každá aplikace v Docku se otevře a dělá, co má. Horní lišta ukazuje její nabídky.',
      note: 'Obchod, Nastavení, Hodiny, Počasí, Hudba a Kalkulačka jsou naše vlastní. Textový editor, Fotky, Dokumenty, Archivy a Snímek obrazovky jsou aplikace KDE v kabátu MintOS. Na řadě je vlastní prohlížeč.'
    },
    {
      name: 'Vyladění',
      current: false,
      state: 'Probíhá',
      goal: 'Sklo, tečky v Docku, světlý a tmavý režim.',
      check: 'Dock rozostří, co je za ním. Světlý a tmavý režim se přepíná v Nastavení.',
      note: 'Všechno funguje a beta 1 přidává světlý vzhled, boční panel a Ovládací centrum.'
    },
    {
      name: 'Instalace',
      current: false,
      state: 'Probíhá',
      goal: 'Dostat MintOS na disk a udržovat ho aktuální.',
      check: 'Obraz se nainstaluje na prázdný virtuální disk a naběhne z něj. Aktualizace chodí z repozitáře MintOS.',
      note: 'Beta 1 se umí nainstalovat na disk, zatím vyzkoušeno na virtuálních. Novější verze se prozatím instaluje znovu.'
    },
    {
      name: 'Vydání 27.0',
      current: false,
      state: 'V plánu',
      goal: 'Obraz pro všechny.',
      check: 'Spolu s ním vyjde kontrolní součet, poznámky k vydání a licence.',
      note: ''
    }
  ];

  var PHASES = IS_CS ? PHASES_CS : PHASES_EN;
  var LABEL_PHASE = IS_CS ? 'Fáze' : 'Phase';

  function initRoadmap(tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    var panel = document.getElementById('phase-panel');
    if (!panel || tabs.length !== PHASES.length) return;

    var kicker = document.getElementById('phase-kicker');
    var name = document.getElementById('phase-name');
    var status = document.getElementById('phase-state');
    var goal = document.getElementById('phase-goal');
    var check = document.getElementById('phase-check');
    var note = document.getElementById('phase-note');

    function select(index, moveFocus) {
      var phase = PHASES[index];

      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
      });
      panel.setAttribute('aria-labelledby', tabs[index].id);

      kicker.textContent = LABEL_PHASE + ' ' + index;
      name.textContent = phase.name;
      status.textContent = phase.state;
      status.classList.toggle('is-current', phase.current);
      goal.textContent = phase.goal;
      check.textContent = phase.check;
      note.textContent = phase.note;
      note.hidden = !phase.note;

      if (moveFocus) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });

    select(Math.max(0, PHASES.findIndex(function (p) { return p.current; })), false);
  }

  /* ---------- Language switch: remember the choice made in the footer ---------- */

  document.querySelectorAll('.lang-switch a').forEach(function (link) {
    link.addEventListener('click', function () {
      try { localStorage.setItem('jas-lang', link.getAttribute('data-lang')); } catch (e) { /* storage may be off */ }
    });
  });

  /* ---------- Option switch (mintUI page): one panel shown at a time ---------- */

  document.querySelectorAll('[data-tabs]').forEach(function (group) {
    var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));

    function show(index, moveFocus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.setAttribute('tabindex', on ? '0' : '-1');
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (moveFocus) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { show(i, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (next !== null) {
          event.preventDefault();
          show(next, true);
        }
      });
    });
  });

  /* ---------- Highlights reel: swipe, dots, and a play button ---------- */

  document.querySelectorAll('[data-reel]').forEach(function (box) {
    var track = box.querySelector('.reel');
    var slides = Array.prototype.slice.call(track.children);
    var dots = box.querySelector('.reel-dots');
    var play = box.querySelector('.reel-play');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var current = 0;
    var wanted = !still;

    function mark(index) {
      current = index;
      Array.prototype.forEach.call(dots.children, function (dot, i) {
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    }
    function go(index) {
      var slide = slides[index];
      track.scrollTo({
        left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
        behavior: still ? 'auto' : 'smooth'
      });
      mark(index);
    }
    function setPlaying(on) {
      box.classList.toggle('is-playing', on);
      play.setAttribute('aria-label', on
        ? (IS_CS ? 'Pozastavit přehrávání' : 'Pause')
        : (IS_CS ? 'Přehrát ukázky' : 'Play'));
    }

    slides.forEach(function (slide, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', (IS_CS ? 'Ukázka ' : 'Highlight ') + (i + 1));
      dot.innerHTML = '<i><b></b></i>';
      dot.addEventListener('click', function () { go(i); });
      dots.appendChild(dot);
    });
    mark(0);
    setPlaying(false);

    dots.addEventListener('animationend', function () {
      if (current < slides.length - 1) go(current + 1);
      else { wanted = false; setPlaying(false); }
    });
    play.addEventListener('click', function () {
      wanted = !box.classList.contains('is-playing');
      if (wanted && current === slides.length - 1) go(0);
      setPlaying(wanted);
    });

    /* Swiping or arrow keys move the reel too, so the dots follow the scroll. */
    var timer = null;
    track.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var middle = track.scrollLeft + track.clientWidth / 2;
        var near = 0;
        slides.forEach(function (slide, i) {
          var d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - middle);
          if (d < Math.abs(slides[near].offsetLeft + slides[near].offsetWidth / 2 - middle)) near = i;
        });
        if (near !== current) mark(near);
      }, 120);
    }, { passive: true });

    /* Plays only while it is on screen. */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        setPlaying(wanted && entries[0].isIntersecting);
      }, { threshold: 0.4 }).observe(track);
    }
  });

  /* ---------- Light and dark: two captures of the same screen ---------- */

  document.querySelectorAll('[data-mood]').forEach(function (group) {
    var stage = document.getElementById(group.getAttribute('data-mood'));
    var buttons = group.querySelectorAll('button');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        stage.classList.toggle('show-dark', button.value === 'dark');
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
      });
    });
  });

  /* ---------- Weather scenes: each button shows its own picture ---------- */

  document.querySelectorAll('[data-scenes]').forEach(function (group) {
    var pictures = document.getElementById(group.getAttribute('data-scenes')).children;
    var buttons = Array.prototype.slice.call(group.querySelectorAll('button'));
    buttons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        buttons.forEach(function (b, i) {
          b.setAttribute('aria-pressed', String(i === index));
          pictures[i].classList.toggle('is-on', i === index);
        });
      });
    });
  });

  /* ---------- Battery demo: the colours of the MintDE status bar ---------- */

  var meter = document.getElementById('meter');
  if (meter) {
    var level = document.getElementById('meter-level');
    var charging = document.getElementById('meter-charging');
    var updateMeter = function () {
      var v = Number(level.value);
      meter.style.setProperty('--level', v + '%');
      meter.querySelector('output').textContent = v + (IS_CS ? ' %' : '%');
      meter.classList.toggle('is-charging', charging.checked);
      meter.classList.toggle('is-empty', !charging.checked && v <= 20);
      meter.classList.toggle('is-low', !charging.checked && v > 20 && v <= 40);
    };
    level.addEventListener('input', updateMeter);
    charging.addEventListener('change', updateMeter);
    updateMeter();
  }

  var roadmap = document.getElementById('timeline');
  if (roadmap) initRoadmap(roadmap);
})();
