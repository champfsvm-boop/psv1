import React from 'react';
import { useWishlistStore } from '../infrastructure/storage/wishlistStore';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { HeartIcon as HeartIconOutline } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';

interface AddToWishlistButtonProps {
  productId: string;
  className?: string;
}

const AddToWishlistButton: React.FC<AddToWishlistButtonProps> = ({ productId, className = '' }) => {
  const { t } = useTranslation();
  const { isInWishlist, toggleItem } = useWishlistStore();
  const isFavorited = isInWishlist(productId);

  const label = isFavorited ? t('wishlist.remove') : t('wishlist.add');

  return (
    <button
      onClick={(e) => {
        // Prevent link navigation when on a product card
        e.preventDefault();
        e.stopPropagation();
        toggleItem(productId);
      }}
      aria-label={label}
      title={label}
      className={`p-2 rounded-full transition-colors duration-200 ${className}`}
    >
      {isFavorited ? (
        <HeartIconSolid className="h-6 w-6 text-rose-500" />
      ) : (
        <HeartIconOutline className="h-6 w-6 text-slate-500 group-hover:text-rose-500" />
      )}
    </button>
  );
};

export default AddToWishlistButton;
