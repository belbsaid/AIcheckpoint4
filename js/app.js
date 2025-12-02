// Application state
let currentMovies = [];
let currentFilter = 'All';
let searchQuery = '';
let searchTimeout = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Load genre filters
  const genreContainer = document.getElementById('genre-filters');
  if (genreContainer) {
    genreContainer.innerHTML = createGenreFilter();
  }
  
  // Load trending movies initially
  loadMovies(getTrendingMovies(20));
  
  // Setup search listener
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Setup modal close on backdrop click
  const modal = document.getElementById('movie-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeMovieModal();
      }
    });
  }
  
  // Setup keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMovieModal();
    }
  });
}

function loadMovies(movies) {
  currentMovies = movies;
  renderMovies();
}

function renderMovies() {
  const container = document.getElementById('movies-grid');
  if (!container) return;
  
  if (currentMovies.length === 0) {
    const message = searchQuery 
      ? `No movies found for "${searchQuery}". Try a different search.`
      : `No movies found in this genre.`;
    container.innerHTML = createEmptyState(message);
    return;
  }
  
  // Add fade-out effect
  container.style.opacity = '0';
  
  setTimeout(() => {
    container.innerHTML = currentMovies.map(movie => createMovieCard(movie)).join('');
    
    // Trigger fade-in with stagger
    setTimeout(() => {
      container.style.opacity = '1';
      const cards = container.querySelectorAll('.movie-card');
      cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.05}s`;
      });
    }, 50);
  }, 200);
}

function handleSearch(e) {
  const query = e.target.value.trim();
  
  // Clear previous timeout
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }
  
  // Debounce search
  searchTimeout = setTimeout(() => {
    searchQuery = query;
    
    if (query) {
      // Search across all movies
      const results = searchMovies(query);
      loadMovies(results);
      
      // Reset genre filter to "All"
      currentFilter = 'All';
      updateGenreButtons();
    } else {
      // If search is cleared, show current genre filter
      filterByGenre(currentFilter);
    }
  }, 300);
}

function filterByGenre(genre) {
  currentFilter = genre;
  searchQuery = '';
  
  // Clear search input
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.value = '';
  }
  
  // Get movies by genre
  const movies = getMoviesByGenre(genre);
  loadMovies(movies);
  
  // Update active button
  updateGenreButtons();
}

function updateGenreButtons() {
  const buttons = document.querySelectorAll('.genre-btn');
  buttons.forEach(btn => {
    const genre = btn.getAttribute('data-genre');
    if (genre === currentFilter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function openMovieModal(movieId) {
  const movie = getMovieById(movieId);
  if (!movie) return;
  
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  modal.innerHTML = createMovieModal(movie);
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Focus trap
  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.focus();
  }
}

function closeMovieModal() {
  const modal = document.getElementById('movie-modal');
  if (!modal) return;
  
  modal.classList.remove('active');
  document.body.style.overflow = '';
  
  // Clear modal content after animation
  setTimeout(() => {
    modal.innerHTML = '';
  }, 300);
}

// Utility function for smooth scroll to top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
