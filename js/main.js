/* J.A.S. Interactive — small progressive enhancements. No dependencies.
 * - Nav: a hairline appears once the page scrolls; a menu button on small screens.
 * - Reveal: sections fade up as they enter the viewport.
 * - MintOS 27 page: the roadmap timeline shows one phase at a time.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var IS_CS = document.documentElement.lang === 'cs';

  /* ---------- Navigation ---------- */

  var nav = document.getElementById('nav');
  var toggle = nav ? nav.querySelector('.menu-toggle') : null;

  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 4);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open
      ? (IS_CS ? 'Zavřít menu' : 'Close menu')
      : (IS_CS ? 'Otevřít menu' : 'Open menu'));
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
  }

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
      goal: 'Write the plan, list what carries over, map the platform calls and settle the open decisions.',
      check: 'An Arch build host is chosen. The image now builds on Arch Linux, on GitHub Actions.',
      note: 'Written so far: the plan, the inventory of MintOS 26 parts, the platform-call map, the decision list and the image skeleton.'
    },
    {
      name: 'Arch base',
      current: false,
      state: 'Done',
      goal: 'Build the Arch live image with archiso and boot it.',
      check: 'The ISO boots to a MintOS login console. The system reports itself as MintOS 27, and pacman -Syu works on the live system.',
      note: 'Done. The image builds on Arch Linux on GitHub Actions and boots to a login in a virtual machine. Installing software works, with signatures checked.'
    },
    {
      name: 'MintDE 6.0 shell',
      current: true,
      state: 'In progress',
      goal: 'Boot the image into the MintDE 6.0 session, a Qt Quick shell on KWin.',
      check: 'The image boots into the MintDE session. The desktop matches the design target. The MintOS menu’s Restart and Shut Down work. A Wayland app, such as foot, opens in a KWin window.',
      note: 'The first ISO built on the Mac boots in a virtual machine to the boot screen, then the desktop. The menu bar, Spotlight, the Launchpad, the Dock, Settings and the login and lock screens are checked in a virtual machine. The newest fixes are not yet in a booted image.'
    },
    {
      name: 'MintOS apps',
      current: false,
      state: 'In progress',
      goal: 'Build the MintOS apps in Qt Quick, and the menu bar, on the new shell.',
      check: 'Each Dock app launches and does its main task. The top bar shows the focused app’s menus. Windows have MintOS title bars.',
      note: 'Settings, Files, Firefox and the Terminal are in the image. The top bar shows the focused app’s name and menus, and every window has a MintOS title bar. The other MintOS apps are planned and stay hidden until they exist.'
    },
    {
      name: 'Polish',
      current: false,
      state: 'In progress',
      goal: 'Blur, running-app dots, and Settings for appearance and displays.',
      check: 'The Dock blurs the windows behind it. Light and dark switch from Settings.',
      note: 'Running-app dots and the display settings are in. The blur is not done yet.'
    },
    {
      name: 'Install and packages',
      current: false,
      state: 'Planned',
      goal: 'Install to a disk and update from the MintOS package repository.',
      check: 'The image installs to a blank virtual disk and boots into MintDE. pacman -Syu pulls packages from the mintos repository.',
      note: ''
    },
    {
      name: 'Release 27.0',
      current: false,
      state: 'Planned',
      goal: 'Publish a public image.',
      check: 'The ISO checksum is published, with release notes, the licence bundle, and the name check done.',
      note: ''
    }
  ];

  var PHASES_CS = [
    {
      name: 'Příprava',
      current: false,
      state: 'Hotovo',
      goal: 'Napsat plán, sepsat, co se přenese, namapovat volání platformy a vyřešit otevřená rozhodnutí.',
      check: 'Je vybrán build host pro Arch. Obraz se nyní sestavuje na Arch Linuxu, na GitHub Actions.',
      note: 'Hotovo: plán, inventář částí MintOS 26, mapa volání platformy, seznam rozhodnutí a kostra obrazu.'
    },
    {
      name: 'Základ Arch',
      current: false,
      state: 'Hotovo',
      goal: 'Sestavit živý obraz Arch pomocí archiso a spustit ho.',
      check: 'ISO se spustí do přihlašovací konzole MintOS. Systém se hlásí jako MintOS 27 a pacman -Syu funguje na živém systému.',
      note: 'Hotovo. Obraz se sestavuje na Arch Linuxu přes GitHub Actions a spouští se do přihlášení ve virtuálním stroji. Instalace softwaru funguje, s ověřenými podpisy.'
    },
    {
      name: 'Shell MintDE 6.0',
      current: true,
      state: 'Probíhá',
      goal: 'Spustit relaci MintDE 6.0, shell v Qt Quick na KWin.',
      check: 'Obraz se spustí do relace MintDE. Desktop odpovídá cílovému obrazu. Restartovat a Vypnout v systémovém menu fungují. Aplikace pro Wayland, například foot, se otevře v okně KWin.',
      note: 'První ISO sestavené na Macu se ve virtuálním stroji spustí do spouštěcí obrazovky a pak do desktopu. Lišta menu, Spotlight, Launchpad, Dok, Nastavení a přihlašovací a zamykací obrazovka jsou ověřené ve virtuálním stroji. Nejnovější opravy zatím nejsou ve spuštěném obrazu.'
    },
    {
      name: 'Aplikace MintOS',
      current: false,
      state: 'Probíhá',
      goal: 'Postavit aplikace MintOS v Qt Quick a lištu menu na novém shellu.',
      check: 'Každá aplikace z doku se spustí a splní svůj hlavní úkol. Horní lišta ukazuje menu aktivní aplikace. Okna mají titulkové lišty MintOS.',
      note: 'V obrazu jsou Nastavení, Soubory, Firefox a Terminál. Horní lišta ukazuje název a nabídky aktivní aplikace a každé okno má titulkovou lištu MintOS. Ostatní aplikace MintOS jsou naplánované a zůstávají skryté, dokud neexistují.'
    },
    {
      name: 'Vyladění',
      current: false,
      state: 'Probíhá',
      goal: 'Rozostření, tečky běžících aplikací a nastavení vzhledu a displejů.',
      check: 'Dok rozostřuje okna za sebou. Světlý a tmavý režim se přepínají v Nastavení.',
      note: 'Tečky běžících aplikací a nastavení displejů už jsou hotové. Rozostření zatím ne.'
    },
    {
      name: 'Instalace a balíčky',
      current: false,
      state: 'Plánováno',
      goal: 'Nainstalovat na disk a aktualizovat z balíčkového repozitáře MintOS.',
      check: 'Obraz se nainstaluje na prázdný virtuální disk a spustí MintDE. pacman -Syu stahuje balíčky z repozitáře mintos.',
      note: ''
    },
    {
      name: 'Vydání 27.0',
      current: false,
      state: 'Plánováno',
      goal: 'Zveřejnit veřejný obraz.',
      check: 'Je zveřejněn kontrolní součet ISO, s poznámkami k vydání, balíkem licencí a dokončenou kontrolou názvu.',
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

  /* ---------- Desktop gallery (mintUI page): thumbnails switch the large picture ---------- */

  document.querySelectorAll('[data-gallery]').forEach(function (group) {
    var big = document.getElementById(group.getAttribute('data-target'));
    var caption = document.getElementById(group.getAttribute('data-caption-target'));
    var thumbs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
    if (!big || !caption) return;

    function show(index, moveFocus) {
      var thumb = thumbs[index];
      big.src = thumb.getAttribute('data-src');
      big.alt = thumb.getAttribute('data-alt');
      caption.textContent = thumb.getAttribute('data-caption');
      thumbs.forEach(function (t, i) {
        t.setAttribute('aria-selected', i === index ? 'true' : 'false');
        t.setAttribute('tabindex', i === index ? '0' : '-1');
      });
      if (moveFocus) thumb.focus();
    }

    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener('click', function () { show(i, false); });
      thumb.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = (i + 1) % thumbs.length;
        else if (event.key === 'ArrowLeft') next = (i - 1 + thumbs.length) % thumbs.length;
        if (next !== null) {
          event.preventDefault();
          show(next, true);
        }
      });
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

  var roadmap = document.getElementById('timeline');
  if (roadmap) initRoadmap(roadmap);
})();
