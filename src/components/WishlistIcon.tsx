import React from 'react';
import { Link } from 'react-router-dom';
import { HeartIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';
import { useWishlistStore } from '../infrastructure/storage/wishlistStore';

const WishlistIcon: React.FC = () => {
  const { t } = useTranslation();
  const { ids } = useWishlistStore();
  const totalItems = ids.length;

  return (
    <Link
      to="/wishlist"
      className="relative p-2 text-slate-600 hover:text-sky-600 transition-colors duration-200"
      aria-label={t('wishlist.viewWishlist', { count: totalItems })}
    >
      <HeartIcon className="h-7 w-7" aria-hidden="true" />
      {totalItems > 0 && (
        <span className="absolute top-0 right-0 block h-5 w-5 transform translate-x-1/3 -translate-y-1/3 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default WishlistIcon;
