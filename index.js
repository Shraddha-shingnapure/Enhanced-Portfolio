const projects = document.querySelectorAll(".project");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},{

    threshold:0.45
});

projects.forEach(project=>{

    observer.observe(project);

});

// Progressive enhancement: cards are visible by default (see style.css).
// This script only ADDS a scroll-triggered reveal animation on top.
// If this file fails to load for any reason, your content still shows fine.

(function () {
  var cards = document.querySelectorAll('.pf-internship-card, .pf-cert-card');
  if (!cards.length) return; // nothing to animate on this page

  // Mark them as "pre-reveal" only now that we know JS is running.
  cards.forEach(function (card) {
    card.classList.add('pf-pre-reveal');
  });

  if (!('IntersectionObserver' in window)) {
    // No observer support: just reveal everything immediately.
    cards.forEach(function (card) {
      card.classList.remove('pf-pre-reveal');
      card.classList.add('pf-visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var group = el.classList.contains('pf-internship-card')
            ? '.pf-internship-card'
            : '.pf-cert-card';
          var siblings = Array.prototype.slice.call(
            el.parentElement.querySelectorAll(group)
          );
          var index = siblings.indexOf(el);
          el.style.animationDelay = (index * 0.12) + 's';
          el.classList.remove('pf-pre-reveal');
          el.classList.add('pf-visible');
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.2 }
  );

  cards.forEach(function (card) {
    observer.observe(card);
  });
})();

// ===================== CERTIFICATE LIGHTBOX =====================
(function () {
  var lightbox = document.getElementById('pf-lightbox');
  if (!lightbox) return; // lightbox markup not present on this page

  var img = document.getElementById('pf-lightbox-img');
  var titleEl = document.getElementById('pf-lightbox-title');
  var certButtons = document.querySelectorAll('.pf-cert-btn');
  var lastFocused = null;

  function openLightbox(src, title) {
    lastFocused = document.activeElement;
    img.src = src;
    img.alt = title || 'Internship certificate';
    titleEl.textContent = title || '';
    lightbox.classList.add('pf-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('pf-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  certButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(btn.getAttribute('data-cert'), btn.getAttribute('data-title'));
    });
  });

  lightbox.querySelectorAll('[data-close]').forEach(function (el) {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('pf-open')) {
      closeLightbox();
    }
  });
})();