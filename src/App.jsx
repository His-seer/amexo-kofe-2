import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Booking from './components/Booking';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Booking />

      <footer style={{ textAlign: 'center', padding: '2rem', fontSize: '0.8rem', opacity: 0.5 }}>
        &copy; {new Date().getFullYear()} Amexo Kofe. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
