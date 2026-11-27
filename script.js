
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  // Close navigation when a menu link is clicked
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');

      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}


// ==========================================
// PROJECT FILTER
// ==========================================

const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-row');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    // Update active filter button
    filterButtons.forEach((item) => {
      item.classList.remove('active');
    });

    button.classList.add('active');

    // Get selected category
    const selectedFilter = button.dataset.filter;

    // Filter project cards
    projectCards.forEach((card) => {
      const category = card.dataset.category;

      const isVisible =
        selectedFilter === 'all' ||
        category === selectedFilter;

      card.classList.toggle('hidden', !isVisible);
    });
  });
});


// ==========================================
// BACK TO TOP
// ==========================================

const backTop = document.getElementById('backTop');

if (backTop) {
  // Show button when scrolling down
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 500);
  });

  // Scroll smoothly to the top
  backTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}


// ==========================================
// WORK EXPERIENCE SLIDER
// ==========================================

const workSlider = document.getElementById('workSlider');

if (workSlider) {
  const track = document.getElementById('workTrack');
  const slides = track.querySelectorAll('.work-slide');
  const dots = document.querySelectorAll('#workDots .slider-dot');
  const counter = document.getElementById('workCount');
  const prevButton = document.getElementById('workPrev');
  const nextButton = document.getElementById('workNext');

  let current = 0;

  function goTo(index) {
    // Wrap around at both ends
    current = (index + slides.length) % slides.length;

    track.style.transform = `translateX(-${current * 100}%)`;
    counter.textContent = `${current + 1} / ${slides.length}`;

    slides.forEach((slide, i) => {
      // inert keeps links in hidden slides out of the tab order
      slide.toggleAttribute('inert', i !== current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  prevButton.addEventListener('click', () => goTo(current - 1));
  nextButton.addEventListener('click', () => goTo(current + 1));

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });

  // Keyboard arrows while the slider is focused
  workSlider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') goTo(current - 1);
    if (event.key === 'ArrowRight') goTo(current + 1);
  });

  // Swipe on touch screens
  let touchStartX = 0;

  workSlider.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  workSlider.addEventListener('touchend', (event) => {
    const deltaX = event.changedTouches[0].clientX - touchStartX;

    if (Math.abs(deltaX) > 50) {
      goTo(deltaX < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });
}


// ==========================================
// PAGED VIEWS (one section per screen)
// Set PAGED to false to go back to the normal scrolling page.
// ==========================================

const PAGED = true;

if (PAGED) {
  const viewIds = ['home', 'experience', 'projects', 'skills', 'certifications'];
  const viewSections = viewIds.map((id) => document.getElementById(id));
  const viewLinks = document.querySelectorAll('#mainNav a[href^="#"]');

  document.body.classList.add('paged');

  function getCurrentView() {
    const id = window.location.hash.slice(1);
    return viewIds.includes(id) ? id : 'home';
  }

  function showView(id) {
    viewSections.forEach((section) => {
      section.classList.toggle('is-active', section.id === id);
    });

    viewLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  // Navbar and brand links switch views instead of scrolling
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const id = link.getAttribute('href').slice(1);

    if (!viewIds.includes(id)) return;

    event.preventDefault();

    if (window.location.hash !== `#${id}`) {
      history.pushState(null, '', `#${id}`);
    }

    showView(id);
  });

  // Browser back/forward buttons
  window.addEventListener('popstate', () => showView(getCurrentView()));

  showView(getCurrentView());

  // Experience tabs: Work Experience / Organizational Experience
  const experienceTabs = document.querySelectorAll('.exp-tab');
  const experienceCards = Array.from(experienceTabs)
    .map((tab) => document.getElementById(tab.dataset.target));

  function showExperience(targetId) {
    experienceCards.forEach((card) => {
      card.classList.toggle('is-hidden', card.id !== targetId);
    });

    experienceTabs.forEach((tab) => {
      const isActive = tab.dataset.target === targetId;

      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-pressed', String(isActive));
    });
  }

  experienceTabs.forEach((tab) => {
    tab.addEventListener('click', () => showExperience(tab.dataset.target));
  });

  showExperience('workSlider');
}
