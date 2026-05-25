import React, { useState } from 'react';
import MainPage from './pages/MainPage.jsx';
import ListPage from './pages/ListPage.jsx';
import './App.css';

function App() {
  const [savedLists, setSavedLists] = useState([]);

  const currentPath = window.location.pathname;

  if (currentPath.startsWith('/list/')) {
    return <ListPage savedLists={savedLists} setSavedLists={setSavedLists} />;
  }

  return <MainPage savedLists={savedLists} setSavedLists={setSavedLists} />;
}

export default App;