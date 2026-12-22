(() => {
  'use strict';

  const navbarToggle = document.getElementById('navbar-toggle');
  const navbarMenu = document.getElementById('navbar-menu');
  const filterTabs = Array.from(
    document.querySelectorAll('.navbar-link[data-filter]')
  );
  const animalGrid = document.getElementById('animal-grid');
  const animalCards = Array.from(
    document.querySelectorAll('#animal-grid .animal-card')
  );

  /**
   * Mengatur buka/tutup menu navigasi mobile via classList.
   * @param {boolean|undefined} forceOpen
   */
  const setMenuState = (forceOpen) => {
    if (!navbarToggle || !navbarMenu) return;

    const shouldOpen =
      typeof forceOpen === 'boolean'
        ? forceOpen
        : !navbarMenu.classList.contains('is-open');

    navbarToggle.classList.toggle('is-active', shouldOpen);
    navbarMenu.classList.toggle('is-open', shouldOpen);
    navbarToggle.setAttribute('aria-expanded', String(shouldOpen));
  };

  /**
   * Menandai tab navigasi yang aktif menggunakan classList.
   * @param {HTMLElement} activeTab
   */
  const setActiveTab = (activeTab) => {
    filterTabs.forEach((tab) => {
      const isSelected = tab === activeTab;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-current', isSelected ? 'page' : 'false');
    });
  };

  /**
   * Menyaring daftar hewan berdasarkan nilai data-category.
   * @param {string} category
   */
  const filterAnimals = (category) => {
    const normalized = (category || 'semua').trim().toLowerCase();

    animalCards.forEach((card) => {
      const cardCategory = (card.dataset.category || '').trim().toLowerCase();
      const shouldShow =
        normalized === 'semua' ||
        normalized === 'all' ||
        cardCategory === normalized;

      card.classList.toggle('is-hidden', !shouldShow);
      card.hidden = !shouldShow;
    });
  };

  if (navbarToggle && navbarMenu) {
    navbarToggle.setAttribute('aria-expanded', 'false');

    navbarToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenuState();
    });

    document.addEventListener('click', (event) => {
      if (!navbarMenu.classList.contains('is-open')) return;
      const target = event.target;
      if (!(target instanceof Node)) return;

      if (!navbarMenu.contains(target) && !navbarToggle.contains(target)) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navbarMenu.classList.contains('is-open')) {
        setMenuState(false);
        navbarToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navbarMenu.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  if (filterTabs.length > 0 && animalGrid && animalCards.length > 0) {
    const initialActive =
      filterTabs.find((tab) => tab.classList.contains('is-active')) ||
      filterTabs[0];

    setActiveTab(initialActive);
    filterAnimals(initialActive.dataset.filter || 'semua');

    filterTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const selectedCategory = tab.dataset.filter || 'semua';
        setActiveTab(tab);
        filterAnimals(selectedCategory);

        if (navbarMenu && navbarMenu.classList.contains('is-open')) {
          setMenuState(false);
        }
      });
    });
  }
})();