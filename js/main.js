// =====================
// HERO SLIDER
// =====================
const heroSlides = document.querySelectorAll('.hero__slide');
const heroDots = document.querySelectorAll('.hero__dot');
let heroIndex = 0;
let heroTimer;

function heroGoTo(i) {
  heroSlides[heroIndex].classList.remove('hero__slide--active');
  heroDots[heroIndex].classList.remove('hero__dot--active');
  heroIndex = (i + heroSlides.length) % heroSlides.length;
  heroSlides[heroIndex].classList.add('hero__slide--active');
  heroDots[heroIndex].classList.add('hero__dot--active');
}

heroDots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(heroTimer);
    heroGoTo(+dot.dataset.slide);
    startHeroTimer();
  });
});

function startHeroTimer() {
  heroTimer = setInterval(() => heroGoTo(heroIndex + 1), 5000);
}
startHeroTimer();

// =====================
// OFFICE SLIDER
// =====================
const officeTrack = document.getElementById('officeTrack');
const officePrev = document.getElementById('officePrev');
const officeNext = document.getElementById('officeNext');
let officePos = 0;

function getOfficeItemW() {
  const item = officeTrack?.querySelector('.office__slide');
  return item ? item.offsetWidth + 20 : 0;
}

function moveOffice(dir) {
  const items = officeTrack?.querySelectorAll('.office__slide');
  if (!items?.length) return;
  const itemW = getOfficeItemW();
  const visible = 4;
  const max = (items.length - visible) * itemW;
  officePos = Math.max(0, Math.min(officePos + dir * itemW, max));
  officeTrack.style.transform = `translateX(-${officePos}px)`;
}

officePrev?.addEventListener('click', () => moveOffice(-1));
officeNext?.addEventListener('click', () => moveOffice(1));

// =====================
// DRUPAL SLIDER (carousel active card)
// =====================
const drupalCards = document.querySelectorAll('.drupal__card');
let drupalActive = 1;

function drupalMove(dir) {
  drupalCards[drupalActive].classList.remove('drupal__card--active');
  drupalActive = (drupalActive + dir + drupalCards.length) % drupalCards.length;
  drupalCards[drupalActive].classList.add('drupal__card--active');
}

document.getElementById('drupalPrev')?.addEventListener('click', () => drupalMove(-1));
document.getElementById('drupalNext')?.addEventListener('click', () => drupalMove(1));

// =====================
// BURGER MENU
// =====================
const burger = document.getElementById('burger');
const nav = document.querySelector('.header__nav');
const headerRight = document.querySelector('.header__right');
burger?.addEventListener('click', () => {
  nav?.classList.toggle('open');
  headerRight?.classList.toggle('open');
});

// =====================
// SCROLL ANIMATIONS
// =====================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.why__item, .drupal__card, .clients__item, .charity__photo, .office__slide').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// =====================
// BACK TO TOP
// =====================
const backTop = document.getElementById('backTop');
window.addEventListener('scroll', () => {
  backTop?.classList.toggle('show', window.scrollY > 400);
  document.querySelector('.header')?.classList.toggle('scrolled', window.scrollY > 10);
});
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
