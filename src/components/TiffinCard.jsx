import React from 'react';
import '../styles/TiffinCard.css';

function TiffinCard({ tiffin }) {
  return (
    <div className="tiffin-card">
      <img src={tiffin.image} alt={tiffin.name} />
      <h3>{tiffin.name}</h3>
      <p>{tiffin.price}</p>
      <button className="add-to-cart">Add to Cart</button>
    </div>
  );
}

export default TiffinCard;