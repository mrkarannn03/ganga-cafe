// PRELOADER
window.addEventListener('load', () => {
  const preloader = document.getElementById('cafe-preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      setTimeout(() => { preloader.remove(); }, 800);
    }, 1500);
  }
});
setTimeout(() => {
  const preloader = document.getElementById('cafe-preloader');
  if (preloader && !preloader.classList.contains('fade-out')) {
    preloader.classList.add('fade-out');
    setTimeout(() => preloader.remove(), 800);
  }
}, 5000);

/* ═══════════════════════════════════════════
   CLOSED NOTICE POPUP 
════════════════════════════════════════════ */
(function () {
  const overlay = document.getElementById('noticeOverlay');
  const board   = document.getElementById('noticeBoard');

  function openNotice() {
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = (window.innerWidth - document.documentElement.clientWidth) + 'px';
  }

  function closeNotice() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }


  // Close on overlay backdrop click (not board)
  overlay.addEventListener('click', function (e) {
    if (!board.contains(e.target)) closeNotice();
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeNotice();
  });

  // Auto-open on page load
  window.addEventListener('load', function () {
    setTimeout(openNotice, 400);
  });
})();

// NAV SCROLL
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
}, { passive: true });

// MOBILE NAV
function toggleNav() {
  const m = document.getElementById('mnav');
  const b = document.getElementById('burger');
  if (!m || !b) return;
  const o = m.classList.toggle('open');
  b.classList.toggle('open', o);
  b.setAttribute('aria-expanded', o);
  m.setAttribute('aria-hidden', !o);
  document.body.style.overflow = o ? 'hidden' : '';
}

document.addEventListener('click', e => {
  const m = document.getElementById('mnav');
  const b = document.getElementById('burger');
  if (m && b && m.classList.contains('open') && !m.contains(e.target) && !b.contains(e.target)) {
    m.classList.remove('open');
    b.classList.remove('open');
    b.setAttribute('aria-expanded', false);
    m.setAttribute('aria-hidden', true);
    document.body.style.overflow = '';
  }
});

// SET ACTIVE NAV LINK BASED ON URL
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  let page = path.split("/").pop().replace(".html", "");
  if (!page || page === "" || page === "index") page = "home";

  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.dataset.p === page) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
});

// MENU FILTER
function mFilter(cat, btn) {
  document.querySelectorAll('.menu-tabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-cat').forEach(s => {
    s.style.display = (cat === 'all' || s.id.includes(cat)) ? 'block' : 'none';
  });
}

// GALLERY FILTER
function gFilter(cat, btn) {
  document.querySelectorAll('.gal-filter .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.m-item').forEach(i => {
    i.style.display = (cat === 'all' || i.dataset.cat === cat) ? 'block' : 'none';
  });
}

// LIGHTBOX
function lb(el) {
  const i = el.querySelector('img');
  const lbx = document.getElementById('lbx');
  const lbImg = document.getElementById('lbImg');
  if (!lbx || !lbImg || !i) return;
  
  lbImg.src = i.src.replace(/w=\d+/, 'w=1400');
  lbImg.alt = i.alt;
  lbx.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLb() {
  const lbx = document.getElementById('lbx');
  if (lbx) {
    lbx.classList.remove('open');
    document.body.style.overflow = '';
  }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

// FADE-IN ANIMATION
function fi() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.fi').forEach(e => e.classList.add('vis'));
    return;
  }
  const obs = new IntersectionObserver(en => {
    en.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });
  
  document.querySelectorAll('.fi:not(.vis)').forEach(e => obs.observe(e));
}
document.addEventListener('DOMContentLoaded', fi);
window.addEventListener('load', fi);
