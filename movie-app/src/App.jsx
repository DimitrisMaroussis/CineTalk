import { useState, useEffect, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer/Footer.jsx';
import LoginModal from './components/LoginModal/LoginModal.jsx';
import Home from './pages/Home.jsx';
import MovieDetails from './pages/MovieDetails.jsx';
import ChatRoom from './pages/ChatRoom.jsx';
import History from './pages/History.jsx';

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem('cinetalk-saved')) || [];
  } catch {
    return [];
  }
}

// movies and tv shows can share an id, so compare both
function isSame(a, b) {
  return a.id === b.id && (a.media_type || 'movie') === (b.media_type || 'movie');
}

function App() {
  const [page, setPage] = useState('home');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [roomName, setRoomName] = useState('First watch reactions');
  const [showLogin, setShowLogin] = useState(false);
  const [saved, setSaved] = useState(loadSaved);
  const [query, setQuery] = useState('');
  const scrollTarget = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('cinetalk-saved', JSON.stringify(saved));
    } catch {
      // storage unavailable, the list just won't persist
    }
  }, [saved]);

  // scroll after the new page has rendered
  useEffect(() => {
    if (scrollTarget.current) {
      document.getElementById(scrollTarget.current)?.scrollIntoView({ behavior: 'smooth' });
      scrollTarget.current = null;
    } else {
      window.scrollTo(0, 0);
    }
  }, [page]);

  function scrollTo(id) {
    if (page === 'home') {
      // wait a frame so a section that just appeared exists
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      );
    } else {
      scrollTarget.current = id;
      setPage('home');
    }
  }

  function navigate(target) {
    if (target === 'rooms') {
      scrollTo('live-rooms');
      return;
    }
    if (target === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setPage(target);
  }

  function search(text) {
    setQuery(text);
    if (text) scrollTo('search-results');
  }

  function openMovie(movie) {
    setSelectedMovie(movie);
    setPage('details');
  }

  function openRoom(movie, name = 'First watch reactions') {
    setSelectedMovie(movie);
    setRoomName(name);
    setPage('room');
  }

  function toggleSaved(movie) {
    setSaved(prev =>
      prev.some(m => isSame(m, movie))
        ? prev.filter(m => !isSame(m, movie))
        : [movie, ...prev]
    );
  }

  return (
    <div className="App">
      <Navbar
        currentPage={page}
        onNavigate={navigate}
        onSearch={search}
        onLogin={() => setShowLogin(true)}
      />

      <main className="page">
        {page === 'home' && (
          <Home
            query={query}
            onSearch={search}
            onSelectMovie={openMovie}
            onJoinRoom={openRoom}
          />
        )}

        {page === 'details' && selectedMovie && (
          <MovieDetails
            movie={selectedMovie}
            isSaved={saved.some(m => isSame(m, selectedMovie))}
            onToggleSave={toggleSaved}
            onSelectMovie={openMovie}
            onJoinRoom={openRoom}
            onBack={() => navigate('home')}
          />
        )}

        {page === 'room' && selectedMovie && (
          <ChatRoom
            movie={selectedMovie}
            roomName={roomName}
            onLeave={() => setPage('details')}
          />
        )}

        {page === 'history' && (
          <History
            saved={saved}
            onSelectMovie={openMovie}
            onExplore={() => navigate('home')}
            onLogin={() => setShowLogin(true)}
          />
        )}
      </main>

      <Footer />

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
}

export default App;
