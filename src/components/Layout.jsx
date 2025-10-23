import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="d-flex flex-column min-vh-100"> 
            
            <Navbar /> 
            
            <main className="flex-grow-1">
                {children} 
            </main>
            
            <footer className="footer mt-auto py-3 bg-light border-top">
                <div className="container text-center">
                    <span className="text-muted">&copy; {new Date().getFullYear()} Pre-Entrega eCommerce | Desarrollado con React y Bootstrap.</span>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
