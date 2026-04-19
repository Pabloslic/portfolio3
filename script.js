// script.js
// Portfolio website interactivity and animations

const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollElements = document.querySelectorAll('.reveal');
const statElements = document.querySelectorAll('.stat-value');
const galleryImages = document.querySelectorAll('[data-lightbox]');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox img');
const lightboxClose = document.querySelector('.lightbox__close');
const progressBar = document.querySelector('.scroll-progress__bar');

// Smooth scrolling for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    if (navMenu.classList.contains('open')) {
      toggleMobileMenu();
    }
  });
});

// Mobile menu toggle
function toggleMobileMenu() {
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('active');
}

navToggle.addEventListener('click', toggleMobileMenu);

// Intersection observer for reveal animations and active nav
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

scrollElements.forEach(el => revealObserver.observe(el));

// Counter animation
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

statElements.forEach(stat => counterObserver.observe(stat));

function animateCounter(element) {
  const targetText = element.dataset.target;
  const targetValue = parseInt(targetText.replace(/[^0-9]/g, ''), 10);
  let current = 0;
  const duration = 1200;
  const stepTime = Math.max(Math.floor(duration / targetValue), 15);

  const timer = setInterval(() => {
    current += Math.ceil(targetValue / (duration / stepTime));
    if (current >= targetValue) {
      clearInterval(timer);
      element.textContent = targetText;
      return;
    }
    element.textContent = "+" + current.toLocaleString();
  }, stepTime);
}

// Lazy load images
const lazyImages = document.querySelectorAll('img[data-src]');
const lazyObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  },
  { rootMargin: '100px 0px' }
);

lazyImages.forEach(img => lazyObserver.observe(img));

// Lightbox modal
galleryImages.forEach(image => {
  image.addEventListener('click', () => {
    lightboxImage.src = image.dataset.src || image.src;
    lightbox.classList.add('open');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImage.src = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox || event.target === lightboxClose) {
    closeLightbox();
  }
});

// Scroll progress indicator
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});

// Hover interaction enhancement for cards
const interactiveCards = document.querySelectorAll('.card, .team-card, .project-card');
interactiveCards.forEach(card => {
  card.addEventListener('mouseenter', () => card.classList.add('hover-active'));
  card.addEventListener('mouseleave', () => card.classList.remove('hover-active'));
});

// Close mobile menu if viewport is resized above mobile breakpoint
window.addEventListener('resize', () => {
  if (window.innerWidth > 900 && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
  }
});
