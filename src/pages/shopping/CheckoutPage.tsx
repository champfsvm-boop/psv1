import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';

const OrderConfirmationPage: React.FC = () => {
  const { t } = useTranslation();
  const { clearCart } = useCart();

  useEffect(() => {
    // We can ignore the dependency warning here as we only want this to run once on mount.
    // clearCart function is stable and won't change.
    clearCart();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="text-center py-20 flex flex-col items-center">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h1 className="mt-6 text-3xl font-extrabold text-slate-900">{t('checkout.title')}</h1>
      <p className="mt-2 text-lg text-slate-600">{t('checkout.successMessage')}</p>
      <p className="mt-1 text-slate-500">{t('checkout.successSubtext')}</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
      >
        {t('checkout.backToHome')}
      </Link>
    </div>
  );
};

export default OrderConfirmationPage;