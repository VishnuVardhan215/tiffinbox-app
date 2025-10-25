import React from 'react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero">
      <h1>Welcome to Tiffinbox</h1>
      <p>Delicious home-cooked meals delivered to your door.</p>
      <button className="cta-button">Order Now</button>
    </section>
  );
}

export default Hero;