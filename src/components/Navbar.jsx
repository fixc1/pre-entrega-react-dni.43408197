import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand fs-4 fw-bold">
          Mi Tiendita
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/categoria/Industrial" className="nav-link">Industrial</Link>
            </li>
            <li className="nav-item">
              <Link to="/categoria/Sports" className="nav-link">Sports</Link>
            </li>
            <li className="nav-item">
              <Link to="/categoria/Toys" className="nav-link">Toys</Link>
            </li>
            <li className="nav-item">
              <Link to="/categoria/Shoes" className="nav-link">Shoes</Link>
            </li>
            <li className="nav-item">
              <Link to="/categoria/Computers" className="nav-link">Computers</Link>
            </li>
            
            <li className="nav-item">
              <Link to="/carrito" className="nav-link">🛒 Carrito</Link>
            </li>
            <li className="nav-item">
              <Link to="/login" className="btn btn-outline-light ms-lg-3">👤 Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
