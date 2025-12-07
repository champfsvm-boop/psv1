import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';

const CartIcon: React.FC = () => {
  const { t } = useTranslation();
  const { cart: items } = useCart();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <Link 
      to="/cart" 
      className="relative p-2 text-slate-600 hover:text-sky-600 transition-colors duration-200"
      aria-label={t('cart.viewCart', { count: totalItems })}
    >
      <ShoppingBagIcon className="h-7 w-7" aria-hidden="true" />
      {totalItems > 0 && (
        <span className="absolute top-0 right-0 block h-5 w-5 transform translate-x-1/2 -translate-y-1/2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex items-center justify-center w-full h-full text-xs font-bold text-white bg-sky-500 rounded-full">
                {totalItems}
            </span>
        </span>
      )}
    </Link>
  );
};

export default CartIcon;