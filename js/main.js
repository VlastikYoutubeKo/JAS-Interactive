/* J.A.S. Interactive — small progressive enhancements. No dependencies.
 * - Nav: a hairline appears once the page scrolls; a menu button on small screens.
 * - Reveal: sections fade up as they enter the viewport.
 * - MintOS 27 page: the roadmap timeline shows one phase at a time.
 */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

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
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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

  var PHASES = [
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
      current: true,
      state: 'In progress',
      goal: 'Build the Arch live image with archiso and boot it.',
      check: 'The ISO boots to a MintOS login console. The system reports itself as MintOS 27, and pacman -Syu works on the live system.',
      note: 'The image builds on Arch Linux, on GitHub Actions, and the first image boots. The original MintDE desktop from MintOS 26 starts on it. Login, package updates and the other exit checks are still being tested.'
    },
    {
      name: 'MintDE on Linux',
      current: false,
      state: 'Planned',
      goal: 'Run the MintDE desktop as a DRM session, with no X server.',
      check: 'The desktop appears in a virtual machine. Pointer and keyboard work through libinput. Files lists /home and Terminal runs a shell.',
      note: ''
    },
    {
      name: 'Apps on Arch',
      current: false,
      state: 'Planned',
      goal: 'Make every MintOS app work on Linux.',
      check: 'Each app launches and does its main task. The Web app loads pages over system TLS, and sysinfo reads /proc.',
      note: ''
    },
    {
      name: 'Wayland',
      current: false,
      state: 'Planned',
      goal: 'Turn MintDE into a Wayland compositor, built on wlroots.',
      check: 'A stock Wayland client, such as foot, runs inside a MintDE window.',
      note: ''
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

      kicker.textContent = 'Phase ' + index;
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

  var roadmap = document.getElementById('timeline');
  if (roadmap) initRoadmap(roadmap);
})();
