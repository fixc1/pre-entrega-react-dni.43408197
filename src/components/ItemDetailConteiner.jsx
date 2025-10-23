import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const ItemDetailContainer = () => {
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { idProducto } = useParams(); 

    const API_BASE_URL = 'https://68fa7e15ef8b2e621e802566.mockapi.io/productos'; 

    useEffect(() => {
        setLoading(true);
        setError(null);
        setProducto(null);

        const url = `${API_BASE_URL}/${idProducto}`; 

        axios.get(url)
            .then(response => {
                setProducto(response.data);
            })
            .catch(err => {
                setError('Error al cargar el detalle del producto.');
            })
            .finally(() => {
                setLoading(false);
            });
            
    }, [idProducto]); 

    if (loading) return <h2 className="text-center mt-5">Cargando detalle del producto...</h2>;
    if (error) return <h2 className="text-danger text-center mt-5">{error}</h2>;
    if (!producto) return <h2 className="text-center mt-5">Producto no encontrado.</h2>;

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="card shadow-lg">
                        <div className="card-body">
                            <div className="row">
                                <div className="col-md-6 mb-4 mb-md-0">
                                    <img 
                                        src={producto.imagen.URL} 
                                        alt={producto.nombre} 
                                        className="img-fluid rounded"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <h1 className="card-title display-5 border-bottom pb-2 mb-3">{producto.nombre}</h1>
                                    
                                    <p className="card-text text-muted">
                                        <small>Categoría: {producto.categoria}</small>
                                    </p>
                                    
                                    <p className="lead">{producto.descripcion}</p>
                                    
                                    <div className="d-flex justify-content-between align-items-center mt-4">
                                        <h3 className="text-primary fw-bold">${producto.precio}</h3>
                                        
                                        <button 
                                            onClick={() => alert(`¡Has agregado "${producto.nombre}" al carrito!`)}
                                            className="btn btn-success btn-lg shadow"
                                        >
                                            Comprar Ahora
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetailContainer;