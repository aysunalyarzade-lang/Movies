import React from 'react';

function Movies({ movies, addToFavorites, favorites }) {
  return (
    <div className="movies-list">
      {!movies || movies.length === 0 ? (
        <p className="no-movies">Filmlər yüklənir...</p>
      ) : (
        movies.map((movie) => {
          const isFavorite = favorites.some(fav => fav.imdbID === movie.imdbID);



          
          return (
            <div key={movie.imdbID} className="movie-card">
              <img 
                src={movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/150'} 
                alt={movie.Title} 
                className="movie-poster"
              />
              <div className="movie-info">
                <h3 className="movie-title">{movie.Title}</h3>
                <p className="movie-year">Year: {movie.Year}</p>
                <button 
                  className={`fav-btn ${isFavorite ? 'disabled-btn' : 'active-btn'}`}
                  onClick={() => addToFavorites(movie)}
                  disabled={isFavorite}
                >
                  + Favorite
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Movies;