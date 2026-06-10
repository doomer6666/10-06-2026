document.addEventListener('DOMContentLoaded', () => {
  const filterContainer = document.getElementById('filters');
  const filterButtons = filterContainer.querySelectorAll('.courses__filter-btn');
  const searchInput = document.getElementById('searchInput');
  const cards = document.querySelectorAll('.course-card');
  const emptyState = document.getElementById('emptyState');

  let activeCategory = 'all';
  let searchQuery = '';

  function updateGrid() {
    let visibleCount = 0;

    cards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardTitle = card.querySelector('.course-card__title').textContent.trim().toLowerCase();
      
      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
      const matchesSearch = cardTitle.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.classList.remove('is-hidden');
        visibleCount++;
      } else {
        card.classList.add('is-hidden');
      }
    });

    if (visibleCount === 0) {
      emptyState.removeAttribute('hidden');
    } else {
      emptyState.setAttribute('hidden', '');
    }
  }

  filterContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.courses__filter-btn');
    if (!btn) return;

    filterButtons.forEach(button => button.classList.remove('courses__filter-btn--active'));
    btn.classList.add('courses__filter-btn--active');

    activeCategory = btn.dataset.filter;
    updateGrid();
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    updateGrid();
  });
});