/* ==========================================================================
   NEBMCI — main.js
   Vanilla JS: nav, reveal animations, counters, map, carousel, gallery
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Data ---------- */
  const MUNICIPALITIES = {
    laur: {
      name: 'Laur',
      attractions: [
        { title: 'Mt. Kemalugong / Paasa Peak', desc: '1,750+ MASL — Highest peak in Nueva Ecija' }
      ]
    },
    gabaldon: {
      name: 'Gabaldon',
      attractions: [
        { title: 'Mt. Sawi / Sawing Balete', desc: '594+ MASL — "The Hugot Peak"' },
        { title: 'Mt. Mingan', desc: '1,901+ MASL — Sierra Madre mystery peak' },
        { title: 'Simbahang Bato', desc: 'The iconic Rock Church' }
      ]
    },
    bongabon: {
      name: 'Bongabon',
      attractions: [
        { title: 'Mt. Labi', desc: '1,620–1,670+ MASL — Twin peaks, mossy forest' },
        { title: 'Deesap Falls', desc: 'Highest waterfall in the province' },
        { title: 'Silangan Falls', desc: 'Pristine cascading falls' },
        { title: '7 Wonder Falls of Nueva Ecija', desc: 'A chain of hidden waterfalls' },
        { title: 'Bongabon Bike Park', desc: 'Trails for mountain biking' },
        { title: 'Ilog Jordan', desc: 'The famed Healing Waters' }
      ]
    },
    caranglan: {
      name: 'Caranglan',
      attractions: [
        { title: 'Mt. 387 / Batong Amat', desc: '"Bohol of the North"' },
        { title: 'Mt. Lakay', desc: '1,390+ MASL — Rafflesia Mountain' },
        { title: 'Aloha Falls', desc: 'Refreshing hidden cascade' }
      ]
    },
    palayan: {
      name: 'Palayan City',
      attractions: [
        { title: 'Mt. Mapait', desc: '367m — Latest hiking destination' }
      ]
    },
    pantabangan: {
      name: 'Pantabangan',
      attractions: [
        { title: 'Pantabangan Dam', desc: 'Landmark reservoir of Central Luzon' },
        { title: 'Mt. Kaanducian', desc: 'Reforestation site — "1 Hiker, 1 Tree" program' }
      ]
    },
    cabanatuan: {
      name: 'Cabanatuan City',
      attractions: [
        { title: 'NEBMCI Home Base', desc: 'Our headquarters in Nueva Ecija' },
        { title: 'Gateway City', desc: 'Your starting point for adventures' }
      ]
    },
    gentinio: {
      name: 'General Tinio',
      attractions: [
        { title: 'Minalungao National Park', desc: 'Stunning Peñaranda River gorge' }
      ]
    },
    gapan: {
      name: 'Gapan',
      attractions: [
        { title: 'Gapan Arch', desc: 'Gateway to the province' }
      ]
    },
    munoz: {
      name: 'Science City of Muñoz',
      attractions: [
        { title: 'PhilRice', desc: 'Philippine Rice Research Institute' }
      ]
    },
    talavera: {
      name: 'Talavera',
      attractions: [
        { title: 'Crystal Wave Resort', desc: 'Popular family destination' }
      ]
    },
    penaranda: {
      name: 'Peñaranda',
      attractions: [
        { title: 'Historic Town', desc: 'Quiet municipality of cultural interest' }
      ]
    }
  };

  const MOUNTAINS = [
    { name: 'Mt. Kemalugong', alt: '1,750+ MASL', loc: 'Laur · Paasa Peak', diff: 5, max: 9, desc: 'Highest peak in Nueva Ecija. Sea of clouds, pine ridges, rare Rafflesia.' },
    { name: 'Mt. Labi', alt: '1,620+ MASL', loc: 'Bongabon', diff: 7, max: 9, desc: 'Twin peaks in primeval mossy forest. Part of Doña Aurora Memorial National Park.' },
    { name: 'Mt. Mingan', alt: '1,901+ MASL', loc: 'Gabaldon / Dingalan', diff: 8, max: 9, desc: 'Mysterious Sierra Madre giant. One of the highest peaks in the range.' },
    { name: 'Mt. Bintuod', alt: '~1,940 MASL', loc: 'Alfonso Castañeda', diff: 9, max: 9, desc: 'Possibly the highest Sierra Madre peak. Explored with Pinoy Mountaineer.' },
    { name: 'Mt. Sawi', alt: '594+ MASL', loc: 'Gabaldon', diff: 3, max: 9, desc: 'The Hugot Peak. Easy day hike with panoramic Central Luzon views.' },
    { name: 'Mt. 387', alt: 'Batong Amat', loc: 'Caranglan', diff: 4, max: 9, desc: 'The Bohol of the North. Chocolate Hills-like scenery.' },
    { name: 'Mt. Mapait', alt: '367 MASL', loc: 'Palayan City', diff: 2, max: 9, desc: 'Latest hiking destination. Great for beginners.' },
    { name: 'Mt. Kaanducian', alt: 'Reforestation', loc: 'Pantabangan', diff: 3, max: 9, desc: 'Reforestation summit near the dam. Plant a tree, climb a peak.' },
    { name: 'Mt. Lakay', alt: '1,390+ MASL', loc: 'Caranglan', diff: 6, max: 9, desc: 'Rafflesia Mountain. Home to rare endemic species.' }
  ];

  const GALLERY = [
    'Summit Photo', 'Sea of Clouds', 'Mossy Forest Trail', 'Waterfall Exploration',
    'Team at Paasa Peak', 'Trail Recovery Program', 'Reforestation Activity', 'Community Outreach',
    'Pine Ridge View', 'Campsite at Dusk', 'River Crossing', 'Wildlife Encounter',
    'Sunrise from the Summit', 'Mountain Ridge Traverse', 'Tree Planting Day', 'Volunteer Cleanup'
  ];

  const TEAM = [
    'Marty Cellona','Jon-jon Bacquel Garcia','Joy Ann Marie Arieta','Alvin Yuzon',
    'Christian Jayson Narciso','Jerome Austria','Anthony Awat','Perry Saico',
    'Jessa Mae Macaraeg','Mark Jayson Dela Cruz','Ma. Theresa Callos Alegre',
    'Leandro Andoy Canaya','Vince Dianne Macabare','Shella Mactal Ocampo',
    'Jun Villalba','Jomel Dela Cruz','Winnie Sheen Asuncion','John Charles Dela Cruz',
    'John Rey Quinones','Bless De Leon'
  ];

  /* ---------- Nav ---------- */
  const nav = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const drawer = document.getElementById('navDrawer');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
  });
  drawer.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      burger.classList.remove('open');
      drawer.classList.remove('open');
    }
  });

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ---------- Stats counters ---------- */
  const counters = document.querySelectorAll('.stat__num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1600;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Interactive Map ---------- */
  const mapContainer = document.getElementById('mapContainer');
  const popup = document.getElementById('mapPopup');
  const popupName = document.getElementById('popupName');
  const popupCount = document.getElementById('popupCount');
  const popupList = document.getElementById('popupList');
  const munis = document.querySelectorAll('.muni');

  function showPopup(id, evt) {
    const data = MUNICIPALITIES[id];
    if (!data) return;
    popupName.textContent = data.name;
    popupCount.textContent = data.attractions.length + (data.attractions.length === 1 ? ' site' : ' sites');
    popupList.innerHTML = data.attractions
      .map(a => `<li><strong>${a.title}</strong>${a.desc}</li>`)
      .join('');

    const rect = mapContainer.getBoundingClientRect();
    const popupWidth = 300;
    const popupHeight = popup.offsetHeight || 200;
    let x, y;
    if (evt && evt.clientX != null) {
      x = evt.clientX - rect.left + 16;
      y = evt.clientY - rect.top + 16;
    } else {
      // fallback: center of the hovered path
      const target = document.querySelector(`.muni[data-id="${id}"]`);
      const tRect = target.getBoundingClientRect();
      x = tRect.left + tRect.width / 2 - rect.left;
      y = tRect.top + tRect.height / 2 - rect.top;
    }
    // Keep within bounds
    if (x + popupWidth > rect.width) x = rect.width - popupWidth - 12;
    if (y + popupHeight > rect.height) y = rect.height - popupHeight - 12;
    if (x < 12) x = 12;
    if (y < 12) y = 12;
    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    popup.classList.add('show');
    popup.setAttribute('aria-hidden', 'false');
  }

  function hidePopup() {
    popup.classList.remove('show');
    popup.setAttribute('aria-hidden', 'true');
    munis.forEach(m => m.classList.remove('active'));
  }

  munis.forEach(m => {
    m.setAttribute('tabindex', '0');
    m.setAttribute('role', 'button');
    m.setAttribute('aria-label', MUNICIPALITIES[m.dataset.id]?.name || m.dataset.id);

    m.addEventListener('mouseenter', (e) => {
      munis.forEach(x => x.classList.remove('active'));
      m.classList.add('active');
      showPopup(m.dataset.id, e);
    });
    m.addEventListener('mousemove', (e) => {
      if (popup.classList.contains('show')) showPopup(m.dataset.id, e);
    });
    m.addEventListener('mouseleave', () => {
      if (!('ontouchstart' in window)) hidePopup();
    });
    m.addEventListener('click', (e) => {
      e.stopPropagation();
      munis.forEach(x => x.classList.remove('active'));
      m.classList.add('active');
      showPopup(m.dataset.id, e);
    });
    m.addEventListener('focus', () => {
      munis.forEach(x => x.classList.remove('active'));
      m.classList.add('active');
      showPopup(m.dataset.id, null);
    });
    m.addEventListener('blur', hidePopup);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.muni') && !e.target.closest('.map-popup')) hidePopup();
  });

  /* ---------- Mountains carousel ---------- */
  const track = document.getElementById('mountainTrack');
  track.innerHTML = MOUNTAINS.map(m => {
    const dots = Array.from({ length: m.max }, (_, i) =>
      `<span class="${i < m.diff ? 'on' : ''}"></span>`
    ).join('');
    return `
      <article class="mt-card">
        <div class="mt-card__media">
          <span class="mt-card__badge">${m.alt}</span>
          <div class="placeholder"><span class="placeholder__label">${m.name}</span></div>
        </div>
        <div class="mt-card__body">
          <h3 class="mt-card__name">${m.name}</h3>
          <p class="mt-card__loc">${m.loc}</p>
          <div class="mt-card__diff">
            <span>Difficulty</span>
            <div class="mt-card__dots">${dots}</div>
            <span>${m.diff}/${m.max}</span>
          </div>
          <p class="mt-card__desc">${m.desc}</p>
          <a href="#" class="mt-card__link">Learn More →</a>
        </div>
      </article>
    `;
  }).join('');

  /* ---------- Gallery ---------- */
  const masonry = document.getElementById('masonry');
  masonry.innerHTML = GALLERY.map(label => `
    <div class="masonry__item" data-label="${label}">
      <div class="placeholder"><span class="placeholder__label">${label}</span></div>
    </div>
  `).join('');

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxLabel = document.getElementById('lightboxLabel');

  masonry.addEventListener('click', (e) => {
    const item = e.target.closest('.masonry__item');
    if (!item) return;
    lightboxLabel.textContent = item.dataset.label;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
  });
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('show');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('show');
      hidePopup();
    }
  });

  /* ---------- Team ---------- */
  const teamRow = document.getElementById('teamRow');
  teamRow.innerHTML = TEAM.map(name => {
    const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `
      <div class="member">
        <div class="member__avatar">${initials}</div>
        <p class="member__name">${name}</p>
      </div>
    `;
  }).join('');

  /* ---------- Parallax-lite on hero ---------- */
  const heroBg = document.querySelector('.hero__bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = `translateY(${y * 0.35}px) scale(${1 + y * 0.0004})`;
      }
    }, { passive: true });
  }
})();
