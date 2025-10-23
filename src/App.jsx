import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; 
import ItemListContainer from './components/ItemListConteiner';
import ItemDetailContainer from'./components/ItemDetailConteiner'; 
import Cart from './components/Cart'; 
import ProtectedRoute from './components/ProtectedRouters'; 

function App() {
  return (
    <BrowserRouter>
      <Layout> 
        <Routes>
          <Route path="/" element={<ItemListContainer />} />
          <Route path="/categoria/:idCategoria" element={<ItemListContainer />} />
          
          <Route path="/producto/:idProducto" element={<ItemDetailContainer />} />
          
          <Route 
            path="/carrito" 
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } 
          />
          
          <Route path="*" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>404 - Página no encontrada</h2>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App