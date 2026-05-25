import React, { useState, useEffect } from 'react';
import SearchBox from '../components/SearchBox.jsx';
import Movies from '../components/Movies.jsx';
import Favorites from '../components/Favorites.jsx';

const API_KEY = 'ee2022cb';

function MainPage({ savedLists, setSavedLists }) {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchDefaultMovies();
  }, []);

  const fetchDefaultMovies = async () => {
   




    
    const defaultTitles = [
      'The Invisible Guest', 'Source Code', 'Shutter Island', 
      'Seven', 'The Prestige', 'Prisoners', 
      'Gone Girl', 'Forrest Gump', 'Nightcrawler', 'Parasite'
    ];
    
    try {
      const promises = defaultTitles.map(title =>
        fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`).then(res => res.json())
      );
      const results = await Promise.all(promises);
      const validMovies = results.filter(m => m && m.Response === "True").map(m => ({
        imdbID: m.imdbID,
        Title: m.Title,
        Year: m.Year,
        Poster: m.Poster
      }));
      setMovies(validMovies.slice(0, 10));
    } catch (error) {
      console.error("Filmlər yüklənərkən xəta:", error);
    }
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      fetchDefaultMovies();
      return;
    }
    try {
      const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
      const data = await response.json();
      if (data && data.Search) {
        setMovies(data.Search.slice(0, 10));
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Axtarış xətası:", error);
    }
  };

  const handleReset = () => {
    setSearchQuery('');
    fetchDefaultMovies();
  };

  const addToFavorites = (movie) => {
    if (!favorites.some(fav => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (id) => {
    setFavorites(favorites.filter(movie => movie.imdbID !== id));
  };

  return (
    <div className="main-page">
      <header className="header" onClick={handleReset} style={{ cursor: 'pointer' }}>
        <h1 className="logo">Movie</h1>
      </header>
      
      <div className="search-container">
        <SearchBox onSearch={handleSearch} searchQuery={searchQuery} />
      </div>

      <main className="main-content">
        <section className="movies-section">
          <Movies movies={movies} addToFavorites={addToFavorites} favorites={favorites} />
        </section>
        
        <section className="favorites-section">
          <Favorites 
            favorites={favorites} 
            setFavorites={setFavorites}
            removeFromFavorites={removeFromFavorites} 
            savedLists={savedLists}
            setSavedLists={setSavedLists}
          />
        </section>
      </main>
    </div>
  );
}

export default MainPage;