import { useEffect, useRef, useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import BigFour from './BigFour';
import FoodMenu from './FoodMenu';
import Visit from './Visit';
import Reserve from './Reserve';
import './App.css';

const PAGE_TITLES = {
  home: 'Home',
  'big-four': 'The Big Four',
  menu: 'Our Menu',
  visit: 'Visit Us',
  reserve: 'Reserve',
};

function getPageFromHash() {
  const page = document.location.hash.replace('#', '');
  return Object.hasOwn(PAGE_TITLES, page) ? page : 'home';
}

function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [reservations, setReservations] = useState([]);
  const mainRef = useRef(null);

  useEffect(() => {
    function handlePopState() {
      setPage(getPageFromHash());
    }

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.title = `${PAGE_TITLES[page]} | Dim Sum Family`;
  }, [page]);

  function navigate(nextPage) {
    window.history.pushState(null, '', `#${nextPage}`);
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  function handleSkipLinkClick(event) {
    event.preventDefault();
    mainRef.current.focus();
  }

  function addReservation(reservation) {
    setReservations((current) => [...current, { ...reservation, id: current.length + 1 }]);
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main" onClick={handleSkipLinkClick}>
        Skip to main content
      </a>

      <Header page={page} onNavigate={navigate} />

      <main id="main" className="main" ref={mainRef} tabIndex={-1}>
        {page === 'home' && <Home onNavigate={navigate} reservations={reservations} />}
        {page === 'big-four' && <BigFour />}
        {page === 'menu' && <FoodMenu />}
        {page === 'visit' && <Visit onNavigate={navigate} />}
        {page === 'reserve' && (
          <Reserve
            reservations={reservations}
            onAddReservation={addReservation}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;