/* ==========================================================================
   NEBMCI — main.js
   Vanilla JS: nav, animations, counters, map, carousel, gallery, team
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  initStickyHeader();
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  initMap();
  initMountainCarousel();
  initGallery();
  initGalleryLightbox();
  initTeam();
  initParallax();
  initFooterYear();
});

/* ---------- Data ---------- */
var MUNICIPALITIES = {
  laur:       { name: 'Laur', attractions: [{ title: 'Mt. Kemalugong / Paasa Peak', desc: '1,750+ MASL: Highest peak in Nueva Ecija' }] },
  gabaldon:   { name: 'Gabaldon', attractions: [{ title: 'Mt. Sawi / Sawing Balete', desc: '594+ MASL: "The Hugot Peak"' }, { title: 'Mt. Mingan', desc: '1,901+ MASL: Sierra Madre mystery peak' }, { title: 'Simbahang Bato', desc: 'The iconic Rock Church' }] },
  bongabon:   { name: 'Bongabon', attractions: [{ title: 'Mt. Labi', desc: '1,620-1,670+ MASL: Twin peaks, mossy forest' }, { title: 'Deesap Falls', desc: 'Highest waterfall in the province' }, { title: 'Silangan Falls', desc: 'Pristine cascading falls' }, { title: '7 Wonder Falls of Nueva Ecija', desc: 'A chain of hidden waterfalls' }, { title: 'Bongabon Bike Park', desc: 'Trails for mountain biking' }, { title: 'Ilog Jordan', desc: 'The famed Healing Waters' }] },
  caranglan:  { name: 'Caranglan', attractions: [{ title: 'Mt. 387 / Batong Amat', desc: '"Bohol of the North"' }, { title: 'Mt. Lakay', desc: '1,390+ MASL: Rafflesia Mountain' }, { title: 'Aloha Falls', desc: 'Refreshing hidden cascade' }] },
  palayan:    { name: 'Palayan City', attractions: [{ title: 'Mt. Mapait', desc: '367m: Latest hiking destination' }] },
  pantabangan:{ name: 'Pantabangan', attractions: [{ title: 'Pantabangan Dam', desc: 'Landmark reservoir of Central Luzon' }, { title: 'Mt. Kaanducian', desc: 'Reforestation site: "1 Hiker, 1 Tree" program' }] },
  cabanatuan: { name: 'Cabanatuan City', attractions: [{ title: 'NEBMCI Home Base', desc: 'Our headquarters in Nueva Ecija' }, { title: 'Gateway City', desc: 'Your starting point for adventures' }] },
  gentinio:   { name: 'General Tinio', attractions: [{ title: 'Minalungao National Park', desc: 'Stunning Peñaranda River gorge' }] },
  gapan:      { name: 'Gapan', attractions: [{ title: 'Gapan Arch', desc: 'Gateway to the province' }] },
  munoz:      { name: 'Science City of Muñoz', attractions: [{ title: 'PhilRice', desc: 'Philippine Rice Research Institute' }] },
  talavera:   { name: 'Talavera', attractions: [{ title: 'Crystal Wave Resort', desc: 'Popular family destination' }] },
  penaranda:  { name: 'Peñaranda', attractions: [{ title: 'Historic Town', desc: 'Quiet municipality of cultural interest' }] }
};

var MOUNTAINS = [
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

var GALLERY_ITEMS = [
  'Summit Photo', 'Sea of Clouds', 'Mossy Forest Trail', 'Waterfall Exploration',
  'Team at Paasa Peak', 'Trail Recovery Program', 'Reforestation Activity', 'Community Outreach',
  'Pine Ridge View', 'Campsite at Dusk', 'River Crossing', 'Wildlife Encounter',
  'Sunrise from the Summit', 'Mountain Ridge Traverse', 'Tree Planting Day', 'Volunteer Cleanup'
];

var TEAM_MEMBERS = [
  'Marty Cellona', 'Jon-jon Bacquel Garcia', 'Joy Ann Marie Arieta', 'Alvin Yuzon',
  'Christian Jayson Narciso', 'Jerome Austria', 'Anthony Awat', 'Perry Saico',
  'Jessa Mae Macaraeg', 'Mark Jayson Dela Cruz', 'Ma. Theresa Callos Alegre',
  'Leandro Andoy Canaya', 'Vince Dianne Macabare', 'Shella Mactal Ocampo',
  'Jun Villalba', 'Jomel Dela Cruz', 'Winnie Sheen Asuncion', 'John Charles Dela Cruz',
  'John Rey Quinones', 'Bless De Leon'
];

/* ---------- Sticky Header ---------- */
function initStickyHeader() {
  var header = document.getElementById('siteHeader');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mobileNav');
  toggle.addEventListener('click', function () {
    var isOpen = toggle.classList.toggle('open');
    nav.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    nav.setAttribute('aria-hidden', String(!isOpen));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      toggle.classList.remove('open');
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ---------- Scroll Animations ---------- */
function initScrollAnimations() {
  var elements = document.querySelectorAll('.fade-in-up');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(function (el) { observer.observe(el); });
}

/* ---------- Animated Counters ---------- */
function initCounters() {
  var counters = document.querySelectorAll('[data-count]');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseInt(el.dataset.count, 10);
      var duration = 1600;
      var start = performance.now();
      function tick(now) {
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString();
        }
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(function (c) { observer.observe(c); });
}

/* ---------- Interactive Map ---------- */
function initMap() {
  var container = document.getElementById('mapContainer');
  var popup = document.getElementById('mapPopup');
  var popupName = document.getElementById('popupName');
  var popupCount = document.getElementById('popupCount');
  var popupList = document.getElementById('popupList');
  var munis = document.querySelectorAll('.muni');

  function showPopup(id, evt) {
    var data = MUNICIPALITIES[id];
    if (!data) return;
    popupName.textContent = data.name;
    popupCount.textContent = data.attractions.length + (data.attractions.length === 1 ? ' site' : ' sites');
    popupList.innerHTML = data.attractions.map(function (a) {
      return '<li><strong>' + a.title + '</strong>' + a.desc + '</li>';
    }).join('');
    var rect = container.getBoundingClientRect();
    var pw = 300;
    var x, y;
    if (evt && evt.clientX != null) {
      x = evt.clientX - rect.left + 16;
      y = evt.clientY - rect.top + 16;
    } else {
      var t = document.querySelector('.muni[data-id="' + id + '"]');
      var tR = t.getBoundingClientRect();
      x = tR.left + tR.width / 2 - rect.left;
      y = tR.top + tR.height / 2 - rect.top;
    }
    if (x + pw > rect.width) x = rect.width - pw - 12;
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
    munis.forEach(function (m) { m.classList.remove('active'); });
  }

  munis.forEach(function (m) {
    m.setAttribute('tabindex', '0');
    m.setAttribute('role', 'button');
    var mData = MUNICIPALITIES[m.dataset.id];
    m.setAttribute('aria-label', mData ? mData.name : m.dataset.id);

    m.addEventListener('mouseenter', function (e) {
      munis.forEach(function (x) { x.classList.remove('active'); });
      m.classList.add('active');
      showPopup(m.dataset.id, e);
    });
    m.addEventListener('mousemove', function (e) {
      if (popup.classList.contains('show')) showPopup(m.dataset.id, e);
    });
    m.addEventListener('mouseleave', function () {
      if (!('ontouchstart' in window)) hidePopup();
    });
    m.addEventListener('click', function (e) {
      e.stopPropagation();
      munis.forEach(function (x) { x.classList.remove('active'); });
      m.classList.add('active');
      showPopup(m.dataset.id, e);
    });
    m.addEventListener('focus', function () {
      munis.forEach(function (x) { x.classList.remove('active'); });
      m.classList.add('active');
      showPopup(m.dataset.id, null);
    });
    m.addEventListener('blur', hidePopup);
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.muni') && !e.target.closest('.map-popup')) hidePopup();
  });
}

/* ---------- Mountain Carousel ---------- */
function initMountainCarousel() {
  var track = document.getElementById('mountainTrack');
  track.innerHTML = MOUNTAINS.map(function (m) {
    var dots = '';
    for (var i = 0; i < m.max; i++) {
      dots += '<span class="' + (i < m.diff ? 'on' : '') + '"></span>';
    }
    return '<article class="mt-card">' +
      '<div class="mt-card-media">' +
        '<span class="mt-card-badge">' + m.alt + '</span>' +
        '<div class="placeholder"><span class="placeholder-label">' + m.name + '</span></div>' +
      '</div>' +
      '<div class="mt-card-body">' +
        '<h3 class="mt-card-name">' + m.name + '</h3>' +
        '<p class="mt-card-loc">' + m.loc + '</p>' +
        '<div class="mt-card-diff">' +
          '<span>Difficulty</span>' +
          '<div class="mt-card-dots">' + dots + '</div>' +
          '<span>' + m.diff + '/' + m.max + '</span>' +
        '</div>' +
        '<p class="mt-card-desc">' + m.desc + '</p>' +
        '<a href="#" class="mt-card-link">Learn More &rarr;</a>' +
      '</div>' +
    '</article>';
  }).join('');
}

/* ---------- Gallery ---------- */
function initGallery() {
  var grid = document.getElementById('galleryGrid');
  grid.innerHTML = GALLERY_ITEMS.map(function (label) {
    return '<div class="gallery-item" data-label="' + label + '">' +
      '<div class="placeholder"><span class="placeholder-label">' + label + '</span></div>' +
    '</div>';
  }).join('');
}

/* ---------- Lightbox ---------- */
function initGalleryLightbox() {
  var lightbox = document.getElementById('lightbox');
  var closeBtn = document.getElementById('lightboxClose');
  var label = document.getElementById('lightboxLabel');
  var grid = document.getElementById('galleryGrid');

  grid.addEventListener('click', function (e) {
    var item = e.target.closest('.gallery-item');
    if (!item) return;
    label.textContent = item.dataset.label;
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
  });
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
  }
}

/* ---------- Team ---------- */
function initTeam() {
  var row = document.getElementById('teamRow');
  row.innerHTML = TEAM_MEMBERS.map(function (name) {
    var parts = name.split(' ');
    var initials = (parts[0][0] + (parts[parts.length - 1][0] || '')).toUpperCase();
    return '<div class="member">' +
      '<div class="member-avatar">' + initials + '</div>' +
      '<p class="member-name">' + name + '</p>' +
    '</div>';
  }).join('');
}

/* ---------- Parallax ---------- */
function initParallax() {
  var bg = document.querySelector('.hero-bg');
  if (!bg) return;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    if (y < window.innerHeight) {
      bg.style.transform = 'translateY(' + (y * 0.3) + 'px) scale(' + (1 + y * 0.0003) + ')';
    }
  }, { passive: true });
}

/* ---------- Footer Year ---------- */
function initFooterYear() {
  var el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}
