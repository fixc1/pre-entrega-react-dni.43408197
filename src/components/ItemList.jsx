import React from 'react';
import Item from './Item';

const ItemList = ({ items }) => {
  return (
    <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '20px', 
        padding: '20px' 
    }}>
      {items.map(producto => ( 
        <Item key={producto.id} producto={producto} /> 
      ))}
    </div>
  );
};

export default ItemList;
