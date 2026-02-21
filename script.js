// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Update year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Subtle fade-in for sections (no strong movement to avoid “rolling” feel)
const observerOptions = {
  threshold: 0.05,
  rootMargin: '0px 0px -30px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
    }
  });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'none';
  section.style.transition = 'opacity 0.5s ease-out';
  observer.observe(section);
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('mobile-open');
    menuToggle.classList.toggle('active');
  });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('mobile-open');
    menuToggle.classList.remove('active');
  });
});

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav(); // Call once on load

// Back to top: show after scrolling down
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
  function toggleBackToTop() {
    backToTop.classList.toggle('visible', window.pageYOffset > 400);
  }
  window.addEventListener('scroll', toggleBackToTop);
  toggleBackToTop();
}

// Hero stays fixed – no parallax (avoids sections "rolling" into each other)

// Full-screen project tabs
(function() {
  const section = document.querySelector('.projects-fullscreen');
  if (!section) return;

  const tabs = section.querySelectorAll('.project-tab');
  const pages = section.querySelectorAll('.project-page');
  const prevBtn = section.querySelector('.project-prev');
  const nextBtn = section.querySelector('.project-next');
  let currentIndex = 0;

  // Tab order: AI(0), Supercomputers(1), Cybersecurity(2), Quantum(3). DOM order: Quantum(0), AI(1), Supercomputers(2), Cybersecurity(3).
  const tabToPageIndex = [1, 2, 3, 0];

  function goTo(index) {
    const n = pages.length;
    if (n === 0) return;
    currentIndex = ((index % n) + n) % n;
    const pageIndex = tabToPageIndex[currentIndex] !== undefined ? tabToPageIndex[currentIndex] : currentIndex;

    tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === currentIndex);
      tab.setAttribute('aria-selected', i === currentIndex);
    });
    pages.forEach((page, i) => {
      page.classList.toggle('active', i === pageIndex);
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => goTo(i));
  });
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!section.contains(document.activeElement) && document.querySelector('.project-page.active')?.closest('.projects-fullscreen')) {
      if (e.key === 'ArrowLeft') { goTo(currentIndex - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { goTo(currentIndex + 1); e.preventDefault(); }
    }
  });
})();

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Light fade-in for project pages and about topics (no slide to avoid scroll glitch)
const projectCards = document.querySelectorAll('.project-page, .about-topic');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
      }, index * 80);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

projectCards.forEach(card => {
  card.style.opacity = '0';
  card.style.transition = 'opacity 0.5s ease-out';
  cardObserver.observe(card);
});
