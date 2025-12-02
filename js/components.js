// UI Component generators

function createMovieCard(movie) {
  return `
    <div class="movie-card" data-movie-id="${movie.id}" onclick="openMovieModal(${movie.id})">
      <div class="movie-poster">
        <img src="${movie.posterPath}" alt="${movie.title} poster" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22%3E%3Crect fill=%22%23222%22 width=%22300%22 height=%22450%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 fill=%22%23666%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2220%22%3E${movie.title}%3C/text%3E%3C/svg%3E'">
        <div class="movie-overlay">
          <div class="movie-rating">
            ${createStarRating(movie.rating)}
            <span class="rating-number">${movie.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-year">${movie.year}</p>
        <div class="movie-genres">
          ${movie.genres.map(genre => `<span class="genre-badge">${genre}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function createMovieModal(movie) {
  return `
    <div class="modal-backdrop" style="background-image: url('${movie.backdropPath}')"></div>
    <div class="modal-content">
      <button class="modal-close" onclick="closeMovieModal()" aria-label="Close modal">&times;</button>
      
      <div class="modal-header">
        <img src="${movie.posterPath}" alt="${movie.title} poster" class="modal-poster" onerror="this.style.display='none'">
        <div class="modal-header-info">
          <h2 class="modal-title">${movie.title}</h2>
          <p class="modal-tagline">${movie.tagline}</p>
          <div class="modal-meta">
            <span class="meta-item">
              <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              ${movie.year}
            </span>
            <span class="meta-item">
              <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              ${movie.runtime} min
            </span>
            <span class="meta-item">
              ${createStarRating(movie.rating)}
              <span class="rating-number">${movie.rating.toFixed(1)}</span>
            </span>
          </div>
          <div class="modal-genres">
            ${movie.genres.map(genre => `<span class="genre-badge">${genre}</span>`).join('')}
          </div>
        </div>
      </div>
      
      <div class="modal-body">
        <div class="modal-section">
          <h3>Overview</h3>
          <p class="modal-overview">${movie.overview}</p>
        </div>
        
        <div class="modal-section">
          <h3>Director</h3>
          <p>${movie.director}</p>
        </div>
        
        <div class="modal-section">
          <h3>Cast</h3>
          <div class="cast-list">
            ${movie.cast.map(member => `
              <div class="cast-member">
                <p class="actor-name">${member.actor}</p>
                <p class="character-name">${member.character}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

function createStarRating(rating) {
  const stars = Math.round(rating / 2); // Convert 10-point to 5-star
  const fullStars = Math.floor(stars);
  const hasHalfStar = stars % 1 !== 0;
  
  let starsHTML = '';
  
  // Full stars
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '<span class="star star-full">★</span>';
  }
  
  // Half star
  if (hasHalfStar) {
    starsHTML += '<span class="star star-half">★</span>';
  }
  
  // Empty stars
  const emptyStars = 5 - Math.ceil(stars);
  for (let i = 0; i < emptyStars; i++) {
    starsHTML += '<span class="star star-empty">★</span>';
  }
  
  return `<div class="star-rating">${starsHTML}</div>`;
}

function createGenreFilter() {
  const genres = getAllGenres();
  return genres.map((genre, index) => `
    <button 
      class="genre-btn ${index === 0 ? 'active' : ''}" 
      data-genre="${genre}"
      onclick="filterByGenre('${genre}')"
    >
      ${genre}
    </button>
  `).join('');
}

function createEmptyState(message) {
  return `
    <div class="empty-state">
      <svg class="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" stroke-width="2"/>
        <line x1="12" y1="8" x2="12" y2="12" stroke-width="2"/>
        <circle cx="12" cy="16" r="1" fill="currentColor"/>
      </svg>
      <h3>No Movies Found</h3>
      <p>${message}</p>
    </div>
  `;
}

function createLoadingSkeleton() {
  return `
    <div class="movie-card skeleton">
      <div class="skeleton-poster"></div>
      <div class="skeleton-info">
        <div class="skeleton-title"></div>
        <div class="skeleton-year"></div>
        <div class="skeleton-genres"></div>
      </div>
    </div>
  `.repeat(8);
}
