import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';

const EmptyCart: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="text-center py-20 flex flex-col items-center">
      <ShoppingCartIcon className="mx-auto h-16 w-16 text-slate-400" aria-hidden="true" />
      <h2 className="mt-6 text-3xl font-bold text-slate-800">{t('cart.emptyTitle')}</h2>
      <p className="mt-2 text-slate-500">{t('cart.emptyMessage')}</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
      >
        {t('cart.continueShopping')}
      </Link>
    </div>
  );
};

export default EmptyCart;
