import React, { useState, useEffect } from 'react';

function SearchBox({ onSearch, searchQuery }) {
  const [text, setText] = useState(searchQuery);

  useEffect(() => {
    setText(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(text);
  };




  
  return (
    <form className="search-box" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="search-input" 
        placeholder="Search movies..." 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="search-button">Search</button>
    </form>
  );
}

export default SearchBox;