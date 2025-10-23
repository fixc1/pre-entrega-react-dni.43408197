import React from 'react';
import { Link } from 'react-router-dom';

const Item = ({ producto }) => {
  const handleAddToCart = () => {
    alert(`¡Has agregado "${producto.nombre}" al carrito!`); 
  };

  return (
    <div className="card m-3" style={{ width: '18rem' }}> 
      <Link to={`/producto/${producto.id}`} className="text-decoration-none text-dark">
        <img 
            src={producto.imagen.URL} 
            alt={producto.nombre} 
            className="card-img-top"
            style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body text-center">
            <h5 className="card-title">{producto.nombre}</h5>
            <p className="card-text text-muted">Categoría: {producto.categoria}</p>
            <p className="card-text fw-bold text-primary fs-4">${producto.precio}</p>
        </div>
      </Link>
      
      <div className="card-footer bg-white border-0 text-center">
        <button 
          onClick={handleAddToCart}
          className="btn btn-success w-100"
        >
          Agregar al Carrito
        </button>
      </div>
      
    </div>
  );
};

export default Item;
