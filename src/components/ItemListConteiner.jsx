import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import ItemList from './ItemList';

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { idCategoria } = useParams(); 
  const API_BASE_URL = 'https://68fa7e15ef8b2e621e802566.mockapi.io/productos'; 

  useEffect(() => {
    setLoading(true);
    setError(null);
    let url = API_BASE_URL;
    if (idCategoria) {
        url = `${API_BASE_URL}?categoria=${idCategoria}`; 
    }

    axios.get(url) 
      .then(response => {
        setProductos(response.data);
      })
      .catch(err => {
        console.error("Error al obtener datos:", err);
        setError('No se pudieron cargar los productos desde MockAPI.');
      })
      .finally(() => {
        setLoading(false);
      });
      
  }, [idCategoria]);

  if (loading) {
    return <h2>Cargando productos... ⏳</h2>;
  }

  if (error) {
    return <h2 style={{ color: 'red' }}>Error: {error}</h2>;
  }
  
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Catálogo de Productos ({idCategoria || 'Todos'})</h1>
      <ItemList items={productos} />
    </div>
  );
};

export default ItemListContainer;