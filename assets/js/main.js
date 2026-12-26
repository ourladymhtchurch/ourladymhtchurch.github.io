/* Our Lady of the Most Holy Trinity Chapel — site script
   Handles the slide-in navigation drawer (the ☰ menu, on narrow screens only since
   2026-12-17), its expandable groups, highlighting the current page, the Resources
   page's list of sections, the contact form, the Next Holy Latin Mass card and the
   click-to-play videos on the home page. */
(function () {
  'use strict';

  var body = document.body;
  var drawer = document.getElementById('drawer');
  var openBtn = document.querySelector('[data-open-drawer]');
  var closeBtn = drawer ? drawer.querySelector('[data-close-drawer]') : null;
  var backdrop = document.querySelector('.drawer-backdrop');

  function openDrawer() {
    body.classList.add('drawer-open');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    body.classList.remove('drawer-open');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.focus();
  }

  if (drawer && openBtn) {
    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('drawer-open')) closeDrawer();
    });

    /* A link to a section of this page (Holy Latin Mass Schedule, Chapel News)
       only scrolls, so close the drawer to show it. Focus stays put (closeDrawer
       would move it to the menu button and scroll back to the top). */
    drawer.addEventListener('click', function (e) {
      var link = e.target.closest('a[href]');
      if (!link || link.target === '_blank' || !body.classList.contains('drawer-open')) return;
      body.classList.remove('drawer-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
    });

    /* The ☰ menu is hidden from 1024px (CSS): if it is open when the window is widened
       that far, close it, so the page can scroll again. */
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 1024px)');
      var onWide = function () {
        if (wide.matches && body.classList.contains('drawer-open')) {
          body.classList.remove('drawer-open');
          drawer.setAttribute('aria-hidden', 'true');
          openBtn.setAttribute('aria-expanded', 'false');
        }
      };
      if (wide.addEventListener) wide.addEventListener('change', onWide);
      else if (wide.addListener) wide.addListener(onWide);
    }

    /* Expandable groups (True Papacy, Dress Code, Media, Resources): the button beside
       the item's link opens and closes its list. */
    Array.prototype.forEach.call(drawer.querySelectorAll('.drawer__group-toggle'), function (btn) {
      btn.addEventListener('click', function () {
        var isOpen = btn.closest('.drawer__group').classList.toggle('drawer__group--open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    /* Highlight the current page and open the group that contains it. A link to a
       section of this page (Media's sections) only opens its group. */
    var here = window.location.pathname.replace(/index\.html$/, '');
    Array.prototype.forEach.call(drawer.querySelectorAll('a[href]'), function (a) {
      if (a.origin !== window.location.origin) return;
      if (a.pathname.replace(/index\.html$/, '') === here) {
        if (!a.hash) a.classList.add('is-active');
        var group = a.closest('.drawer__group');
        if (group) {
          group.classList.add('drawer__group--open');
          var t = group.querySelector('.drawer__group-toggle');
          if (t) t.setAttribute('aria-expanded', 'true');
        }
      }
    });
  }

  /* Resources page: in the list of sections, mark the section being read (from 1024px the
     list stays in view beside the sections). Without JavaScript the list still works. */
  var resNav = document.querySelector('.resource-nav');
  if (resNav) {
    var navLinks = Array.prototype.slice.call(resNav.querySelectorAll('a[href^="#"]'));
    var sections = navLinks.map(function (a) {
      return document.getElementById(decodeURIComponent(a.hash.slice(1)));
    });
    var current = null;
    var markSection = function () {
      var line = window.innerHeight * 0.3, pick = -1;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) pick = i; });
      var link = pick >= 0 ? navLinks[pick] : null;
      if (link === current) return;
      if (current) { current.classList.remove('is-current'); current.removeAttribute('aria-current'); }
      if (link) { link.classList.add('is-current'); link.setAttribute('aria-current', 'location'); }
      current = link;
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; markSection(); });
    }, { passive: true });
    window.addEventListener('resize', markSection);
    markSection();
  }

  /* Contact form: a static site has no mail server. Since 2026-12-04 Send opens the
     visitor's email app with a message to the form's data-mailto address (info@olmhtchurch.org,
     site.chapel.email), the name, email and message filled in, and shows a note.
     The fields are kept, in case no email app opens. A form with an action (a form service)
     is left alone. */
  var form = document.getElementById('contact-form');
  if (form && !form.getAttribute('action')) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;
      var to = form.getAttribute('data-mailto');
      if (to) {
        var name = (form.elements.name && form.elements.name.value || '').trim();
        var email = (form.elements.email && form.elements.email.value || '').trim();
        var message = (form.elements.message && form.elements.message.value || '').trim();
        /* the subject's words: data-subject and data-visitor on the Spanish page (since 2026-12-15) */
        var subject = (form.getAttribute('data-subject') || 'Message from') + ' ' +
          (name || form.getAttribute('data-visitor') || 'a visitor') + ' (olmhtchurch.org)';
        var text = (message ? message + '\n\n' : '') + name + (email ? '\n' + email : '');
        var link = document.createElement('a');
        link.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
        link.click();
      }
      var note = form.querySelector('.form-success');
      if (note) note.hidden = false;
    });
  }

  /* Next Mass card (home page): show the first Mass in _data/schedule.yml that has not
     ended yet (counted as one hour after it starts) and, under it, the later ones of the
     same day (since 2026-12-24) and those with also_next: true (since 2026-12-25). If every
     listed Mass is past, show the "being updated" message instead. A Mass whose date could
     not be read is shown. */
  var nextMass = document.querySelector('[data-next-mass]');
  if (nextMass) {
    var items = nextMass.querySelectorAll('[data-start]');
    var cutoff = Date.now() - 60 * 60 * 1000;
    var shown = null;
    for (var i = 0; i < items.length && !shown; i++) {
      var start = Date.parse(items[i].getAttribute('data-start'));
      if (isNaN(start) || start > cutoff) shown = items[i];
    }
    var day = function (el) { return isNaN(Date.parse(el.getAttribute('data-start'))) ? null : el.getAttribute('data-start').slice(0, 10); };
    var after = false;
    Array.prototype.forEach.call(items, function (el) {
      var sameDay = after && day(el) !== null && day(el) === day(shown);
      var also = sameDay || (after && el.hasAttribute('data-also-next'));
      if (el === shown) after = true;
      el.hidden = el !== shown && !also;
      el.classList.toggle('next-mass__item--also', also);
      el.classList.toggle('next-mass__item--same-day', sameDay);
    });
    var none = nextMass.querySelector('[data-next-mass-none]');
    if (none) none.hidden = !!shown;
  }

  /* Click-to-play videos (_includes/youtube-facade.html, and since 2026-12-01
     _includes/rumble-facade.html): the page shows only a thumbnail, and YouTube's or
     Rumble's player is loaded when the visitor clicks it. Without this script the link
     simply opens the video on YouTube or Rumble. */
  Array.prototype.forEach.call(document.querySelectorAll('a[data-youtube], a[data-rumble]'), function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var start = link.getAttribute('data-start');
      var rumble = link.getAttribute('data-rumble');
      var frame = document.createElement('iframe');
      frame.src = rumble ?
        'https://rumble.com/embed/' + encodeURIComponent(rumble) + '/?autoplay=2' :
        'https://www.youtube.com/embed/' + encodeURIComponent(link.getAttribute('data-youtube')) +
        '?rel=0&autoplay=1' + (start ? '&start=' + encodeURIComponent(start) : '');
      frame.title = link.getAttribute('data-title') || 'Video';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      frame.allowFullscreen = true;
      var box = document.createElement('div');
      box.className = 'video';
      box.appendChild(frame);
      link.parentNode.replaceChild(box, link);
      frame.focus();
    });
  });

  /* Background music on the home page (since 2026-12-07; _data/music.yml, _includes/hero.html).
     The MP3 (assets/music/, the one MP3 kept on the site, since Google Drive won't let other
     websites play its files) loops. Browsers block sound until the visitor
     interacts with the page, so it starts at once where that is allowed, otherwise at the
     first tap, click or key press anywhere on the page. The MP3 button plays and pauses it; a
     pause lasts for that visit only (sessionStorage, since 2026-12-11, the user's request that
     it play whenever someone enters the page; until then it was kept for later visits too, in
     localStorage, which is cleared here). It pauses when a video starts, and picks up where it
     was when the visitor comes back to the home page, with the Back button too (since
     2026-12-25: a browser may show the page again just as it was left, its music stopped). */
  var musicToggle = document.querySelector('[data-music-toggle]');
  if (musicToggle) {
    var PAUSED_KEY = 'olmht-music-paused', TIME_KEY = 'olmht-music-time';
    var store = function (area, key, value) {
      try { if (value === null) window[area].removeItem(key); else window[area].setItem(key, value); } catch (e) {}
    };
    var read = function (area, key) { try { return window[area].getItem(key); } catch (e) { return null; } };
    store('localStorage', PAUSED_KEY, null);

    var music = new Audio();
    music.preload = 'none';
    music.loop = true;
    music.src = musicToggle.getAttribute('data-src');
    music.volume = Math.min(1, Math.max(0, parseFloat(musicToggle.getAttribute('data-volume')) || 0.6));
    /* the saved place is "seconds file", so a new recording starts from its beginning */
    var saved = (read('sessionStorage', TIME_KEY) || '').split(' ');
    var resumeAt = saved[1] === music.src ? parseFloat(saved[0]) : 0;
    if (resumeAt > 0) {
      music.addEventListener('loadedmetadata', function () {
        if (resumeAt < music.duration) music.currentTime = resumeAt;
      }, { once: true });
    }

    var label = musicToggle.querySelector('[data-music-label]');
    var showPlaying = function (playing) {
      musicToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
      label.textContent = musicToggle.getAttribute(playing ? 'data-pause-text' : 'data-play-text');
    };
    musicToggle.setAttribute('role', 'button');
    showPlaying(false);
    music.addEventListener('playing', function () { showPlaying(true); });
    music.addEventListener('pause', function () { showPlaying(false); });

    var start = function () {
      var p = music.play();
      return p && p.then ? p : Promise.resolve();
    };

    var gestures = ['pointerdown', 'keydown', 'touchend', 'click'];
    var stopWaiting = function () {
      gestures.forEach(function (type) { document.removeEventListener(type, onFirstGesture, true); });
    };
    /* the first tap, click or key press anywhere, except on the music's own buttons, a video
       or a link to one (those handle the music themselves) */
    var onFirstGesture = function (e) {
      var t = e.target;
      if (t.closest && t.closest('[data-music], a[data-youtube], a[data-rumble], video, audio, iframe')) return;
      start().then(stopWaiting, function () {});
    };

    musicToggle.addEventListener('click', function (e) {
      e.preventDefault();
      stopWaiting();
      if (music.paused) {
        store('sessionStorage', PAUSED_KEY, null);
        start().catch(function () { window.open(musicToggle.href, '_blank', 'noopener'); });
      } else {
        store('sessionStorage', PAUSED_KEY, '1');
        music.pause();
      }
    });

    /* another recording or a video on the page takes over */
    document.addEventListener('play', function (e) { if (e.target !== music) music.pause(); }, true);
    Array.prototype.forEach.call(document.querySelectorAll('a[data-youtube], a[data-rumble], [data-music-youtube]'), function (el) {
      el.addEventListener('click', function () { stopWaiting(); music.pause(); });
    });

    window.addEventListener('pagehide', function () {
      store('sessionStorage', TIME_KEY, music.currentTime > 0 ? music.currentTime + ' ' + music.src : null);
    });

    var begin = function () {
      if (read('sessionStorage', PAUSED_KEY) === '1') return;
      gestures.forEach(function (type) { document.addEventListener(type, onFirstGesture, true); });
      start().then(stopWaiting, function () {});
    };
    begin();
    window.addEventListener('pageshow', function (e) { if (e.persisted && music.paused) begin(); });
  }
})();
