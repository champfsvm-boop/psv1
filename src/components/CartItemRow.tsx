import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CartItem } from '../types';
import { useCart } from '../context/CartContext';
import { TrashIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';

interface CartItemRowProps {
  item: CartItem;
}

const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { t } = useTranslation();
  const { removeItem, updateQuantity } = useCart();
  const inputId = `quantity-${item.id}`;

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value, 10);
    if (!isNaN(newQuantity)) {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <li className="flex py-6">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-slate-200">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-base font-medium text-slate-900">
            <h3>
              <Link to={`/products/${item.id}`}>{item.name}</Link>
            </h3>
            <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
          </div>
          <p className="mt-1 text-sm text-slate-500">{t('cart.priceEach', { price: item.price.toFixed(2) })}</p>
        </div>
        <div className="flex flex-1 items-end justify-between text-sm">
          <div className="flex items-center border border-slate-200 rounded-md group focus-within:ring-2 focus-within:ring-sky-500">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-2 text-slate-500 hover:text-slate-800 focus:outline-none"
              aria-label={t('cart.decreaseQuantity')}
              aria-controls={inputId}
            >
              <MinusIcon className="h-4 w-4" />
            </button>
            <label htmlFor={inputId} className="sr-only">
              {t('cart.quantityFor', { name: item.name })}
            </label>
            <input
              type="number"
              id={inputId}
              name={inputId}
              value={item.quantity}
              onChange={handleQuantityChange}
              className="w-12 border-0 text-center text-slate-900 p-0 focus:ring-0"
              min="0"
            />
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-2 text-slate-500 hover:text-slate-800 focus:outline-none"
              aria-label={t('cart.increaseQuantity')}
              aria-controls={inputId}
            >
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
          <div className="flex">
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="font-medium text-red-600 hover:text-red-500 flex items-center"
            >
              <TrashIcon className="h-4 w-4 mr-1" />
              <span>{t('cart.remove')}</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
};

export default CartItemRow;