import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ListPage({ savedLists }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentList, setCurrentList] = useState(null);

  useEffect(() => {
    const foundList = savedLists.find(l => l.id === id);
    if (foundList) {
      setCurrentList(foundList);
    } else {
      fetch(`https://acb-api.algoritmika.org/api/movies/list/${id}`)
        .then(res => res.json())
        .then(data => {
          if (data) {
            setCurrentList(data);
          }
        })
        .catch(err => console.error("Siyahı gətirilərkən xəta:", err));
    }
  }, [id, savedLists]);

  if (!currentList) {
    return <div className="loading">Siyahı yüklənir və ya tapılmadı...</div>;
  }

  return (
    <div className="list-page-container">
      <header className="header">
        <h1 className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Movie</h1>
      </header>

      <main className="list-page-main">
        <h2 className="list-page-title">{currentList.title}</h2>
        <div className="list-page-movies">
          {currentList.movies && currentList.movies.map((movie, index) => {
            const movieTitle = movie.Title || `Film ID: ${movie}`;
            return (
              <div key={index} className="list-page-item">
                <span>={movieTitle}</span>
                <a 
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movieTitle + ' trailer')}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="imdb-badge"
                >
                  IMDb
                </a>
              </div>
            );
          })}
        </div>
        <button className="movies-back-btn" onClick={() => navigate('/')}>Movies</button>
      </main>
    </div>
  );
}

export default ListPage;