import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';
import EmptyCart from '../../components/EmptyCart';
import CartItemRow from '../../components/CartItemRow';
import CartSummary from '../../components/CartSummary';

const CartPage: React.FC = () => {
  const { t } = useTranslation();
  const { cart: items } = useCart();
  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">{t('cart.title')}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <ul role="list" className="divide-y divide-slate-200">
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </ul>
        </div>
        
        <div className="lg:col-span-1">
          <CartSummary totalPrice={totalPrice} />
        </div>
      </div>
    </div>
  );
};

export default CartPage;