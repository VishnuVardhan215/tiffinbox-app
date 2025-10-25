import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TiffinGrid from './components/TiffinGrid.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <TiffinGrid />
      <Footer />
    </div>
  );
}

export default App;