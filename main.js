(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');
  const scrollTopBtn = document.getElementById('scrollTop');
  const breedSearch = document.getElementById('breedSearch');
  const searchClear = document.getElementById('searchClear');
  const searchResult = document.getElementById('searchResult');
  const breedsGrid = document.getElementById('breedsGrid');
  const breedsEmpty = document.getElementById('breedsEmpty');
  const breedCards = document.querySelectorAll('.breed-card');

  function handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    updateActiveNavLink();
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function filterBreeds() {
    const query = breedSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    searchClear.hidden = query.length === 0;

    breedCards.forEach(function (card) {
      const name = card.getAttribute('data-name') || '';
      const tags = card.getAttribute('data-tags') || '';
      const title = card.querySelector('.breed-card__title').textContent.toLowerCase();
      const desc = card.querySelector('.breed-card__desc').textContent.toLowerCase();
      const searchText = name + ' ' + tags + ' ' + title + ' ' + desc;

      if (query === '' || searchText.includes(query)) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (visibleCount === 0) {
      breedsEmpty.hidden = false;
      breedsGrid.style.display = 'none';
      searchResult.textContent = '';
    } else {
      breedsEmpty.hidden = true;
      breedsGrid.style.display = '';
      if (query !== '') {
        const word = getBreedWord(visibleCount);
        searchResult.textContent = 'Найдено: ' + visibleCount + ' ' + word;
      } else {
        searchResult.textContent = '';
      }
    }
  }

  function getBreedWord(count) {
    const mod10 = count % 10;
    const mod100 = count % 100;

    if (mod100 >= 11 && mod100 <= 19) {
      return 'пород';
    }
    if (mod10 === 1) {
      return 'порода';
    }
    if (mod10 >= 2 && mod10 <= 4) {
      return 'породы';
    }
    return 'пород';
  }

  function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.breed-card, .care-card, .fact-card');

    if (!('IntersectionObserver' in window)) {
      animatedElements.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animatedElements.forEach(function (el, index) {
      el.style.transitionDelay = (index % 4) * 0.1 + 's';
      observer.observe(el);
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          closeMobileMenu();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  navToggle.addEventListener('click', toggleMobileMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', function (e) {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  window.addEventListener('scroll', handleScroll, { passive: true });

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  breedSearch.addEventListener('input', filterBreeds);

  searchClear.addEventListener('click', function () {
    breedSearch.value = '';
    breedSearch.focus();
    filterBreeds();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  handleScroll();
  initScrollAnimations();
  initSmoothScroll();
})();
