// ==============================
// NAVBAR MOBILE
// ==============================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Buka menu');
    });
  });
}

// ==============================
// SMOOTH SCROLL UNTUK LINK ANCHOR
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==============================
// REVEAL SECTION SAAT SCROLL
// ==============================
const revealItems = document.querySelectorAll('.reveal');

if (revealItems.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealItems.forEach(item => revealObserver.observe(item));
}

// ==============================
// ACTIVE LINK UNTUK SIDEBAR BELAJAR
// ==============================
const lmsLinks = document.querySelectorAll('.lms-nav__item');

if (lmsLinks.length > 0) {
  const lmsSections = document.querySelectorAll('.lesson-card');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          lmsLinks.forEach(link => link.classList.remove('active'));
          const activeLink = document.querySelector(`.lms-nav__item[href="#${id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    {
      rootMargin: '-30% 0px -55% 0px',
      threshold: 0.1
    }
  );

  lmsSections.forEach(section => sectionObserver.observe(section));
}

// ==============================
// FALLBACK GAMBAR JIKA GAGAL DIMUAT
// ==============================
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => {
    if (img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';

    const wrapper = img.closest('.media-card, .team-card__photo, .lesson-media');
    if (wrapper) {
      wrapper.innerHTML = '<div class="image-fallback__box">Gambar belum ditambahkan</div>';
    } else {
      img.style.display = 'none';
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback__box';
      fallback.textContent = 'Gambar belum ditambahkan';
      img.parentNode?.insertBefore(fallback, img.nextSibling);
    }
  });
});