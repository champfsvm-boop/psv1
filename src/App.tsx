import React from 'react';
import { HashRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AppLayout from './AppLayout';

const App: React.FC = () => {
  return (
    <CartProvider>
      <HashRouter>
        <AppLayout />
      </HashRouter>
    </CartProvider>
  );
};

export default App;