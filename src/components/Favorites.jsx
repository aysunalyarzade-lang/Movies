import React, { useState } from 'react';

function Favorites({ favorites, setFavorites, removeFromFavorites, savedLists, setSavedLists }) {
  const [listName, setListName] = useState('');
  const [showSavedLists, setShowSavedLists] = useState(false);

  const handleSaveList = async () => {
    if (!listName.trim() || favorites.length === 0) return;

    const localNewList = {
      id: Date.now().toString(),
      title: listName,
      movies: [...favorites]
    };

    setSavedLists([...savedLists, localNewList]);
    setFavorites([]);
    setListName('');

    const requestBody = {
      title: listName,
      movies: favorites.map(m => m.imdbID)
    };

    try {
      await fetch('https://acb-api.algoritmika.org/api/movies/list', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });
    } catch (error) {
      console.error("Siyahı göndərilərkən xəta:", error);
    }
  };

  const handleDeleteList = (id) => {
    setSavedLists(savedLists.filter(list => list.id !== id));
  };

  const hasText = listName.trim().length > 0;
  const isReadyToClick = hasText && favorites.length > 0;

  return (
    <div className="favorites-box">
      {!showSavedLists ? (
        <>
          <div className="current-favs">
            {favorites.map(movie => (
              <div key={movie.imdbID} className="fav-item">
                <span>{movie.Title}</span>
                <button className="img-style-close-btn" onClick={() => removeFromFavorites(movie.imdbID)}>×</button>
              </div>
            ))}
          </div>

          <div className="list-form">
            <input 
              type="text" 
              placeholder="" 
              value={listName} 
              onChange={(e) => setListName(e.target.value)}
              className="list-name-input"
            />
            
            <button 
              onClick={handleSaveList}
              disabled={!isReadyToClick}
              className={`action-btn ${isReadyToClick ? 'purple-btn' : 'gray-btn'}`}
            >
              Add To Favorite List
            </button>



            <button 
              className="action-btn purple-btn style-look-btn"
              onClick={() => setShowSavedLists(true)}
            >
              Look At Favorite List
            </button>


            
          </div>
        </>
      ) : (
        <div className="saved-lists-page-full">
          {}
          <div className="saved-lists-outer-border">
            <div className="saved-lists-container">
              {savedLists.map((list) => (
                <div key={list.id} className="saved-list-card-full">
                  <h4 className="saved-list-title-full">{list.title}</h4>
                  <div className="saved-list-movies">
                    {list.movies.map(movie => (
                      <div key={movie.imdbID} className="saved-movie-item">
                        <span>{movie.Title}</span>
                        <a 
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.Title + ' official trailer')}`} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="imdb-badge"
                        >
                          IMDb
                        </a>
                      </div>
                    ))}
                  </div>
                  <button className="img-style-close-btn-outer" onClick={() => handleDeleteList(list.id)}>×</button>
                </div>
              ))}
            </div>
          </div>
          










          <button 
            className="action-btn purple-btn movies-toggle-btn"
            onClick={() => setShowSavedLists(false)}
          >
            Movies
          </button>
        </div>
      )}
    </div>
  );
}

export default Favorites;