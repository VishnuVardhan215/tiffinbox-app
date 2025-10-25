import React from 'react';
import TiffinCard from './TiffinCard';
import '../styles/TiffinGrid.css';

const tiffins = [
  { id: 1, name: 'Chicken Biryani', price: '$12', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'Paneer Tikka', price: '$10', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'Dal Makhani', price: '$8', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  { id: 4, name: 'Aloo Gobi', price: '$7', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
];

function TiffinGrid() {
  return (
    <section className="tiffin-grid">
      <h2>Our Menu</h2>
      <div className="grid">
        {tiffins.map(tiffin => (
          <TiffinCard key={tiffin.id} tiffin={tiffin} />
        ))}
      </div>
    </section>
  );
}

export default TiffinGrid;