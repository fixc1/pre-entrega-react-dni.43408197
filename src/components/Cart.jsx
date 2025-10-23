import React from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {

    return (
        <div className="container mt-5">
            <div className="alert alert-info text-center" role="alert">
                <h2>Carrito de Compras</h2>
                <p>Esta ruta está protegida, simulando un inicio de sesión.</p>
                <p>El carrito aún no tiene funcionalidad real. Por favor, implementa aquí el listado de productos y la funcionalidad de vaciado.</p>
                <Link to="/" className="btn btn-primary mt-3">Volver a la Tienda</Link>
            </div>
        </div>
    );
};

export default Cart;
