import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface CartSummaryProps {
  totalPrice: number;
}

const CartSummary: React.FC<CartSummaryProps> = ({ totalPrice }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [discountCode, setDiscountCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleApplyDiscount = () => {
    if (discountCode.toUpperCase() === 'SAVE10') {
      const discount = totalPrice * 0.10;
      setDiscountAmount(discount);
      setError(null);
    } else {
      setDiscountAmount(0);
      setError(t('cart.invalidCodeError'));
    }
  };

  const finalTotal = totalPrice - discountAmount;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
      <h2 className="text-lg font-medium text-slate-900 border-b pb-4">{t('cart.summary')}</h2>
      
      <div className="mt-4">
        <label htmlFor="discount-code" className="sr-only">{t('cart.discountCodePlaceholder')}</label>
        <div className="flex space-x-2">
          <input
            type="text"
            id="discount-code"
            name="discount-code"
            value={discountCode}
            onChange={(e) => {
              setDiscountCode(e.target.value);
              if (error) setError(null);
            }}
            placeholder={t('cart.discountCodePlaceholder')}
            className="block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
          />
          <button
            type="button"
            onClick={handleApplyDiscount}
            className="rounded-md bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 flex-shrink-0"
          >
            {t('cart.applyButton')}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">{t('cart.subtotal')}</p>
          <p className="text-sm font-medium text-slate-900">${totalPrice.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-600">{t('cart.shipping')}</p>
          <p className="text-sm font-medium text-slate-900">{t('cart.free')}</p>
        </div>
        {discountAmount > 0 && (
          <div className="flex items-center justify-between text-emerald-600">
            <p className="text-sm font-medium">{t('cart.discountLabel')}</p>
            <p className="text-sm font-medium">-${discountAmount.toFixed(2)}</p>
          </div>
        )}
        <div className="border-t border-slate-200 pt-4 flex items-center justify-between">
          <p className="text-base font-medium text-slate-900">{t('cart.orderTotal')}</p>
          <p className="text-xl font-bold text-slate-900">${finalTotal.toFixed(2)}</p>
        </div>
      </div>
      <div className="mt-6">
        <button
          onClick={handleCheckout}
          className="w-full bg-sky-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        >
          {t('cart.checkout')}
        </button>
      </div>
    </div>
  );
};

export default CartSummary;