
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Review } from '../types';
import StarRating from './StarRating';

interface ProductReviewsProps {
  reviews: Review[];
}

const ProductReviews: React.FC<ProductReviewsProps> = ({ reviews }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl mt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">{t('product.customerReviews')}</h2>
      {reviews.length > 0 ? (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-slate-200 pb-6 last:border-b-0 last:pb-0">
              <div className="flex items-center mb-2">
                <p className="font-semibold text-slate-900 mr-4">{review.author}</p>
                <StarRating rating={review.rating} />
              </div>
              <p className="text-sm text-slate-500 mb-3">{new Date(review.date).toLocaleDateString()}</p>
              <p className="text-slate-600 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-slate-500">{t('product.noReviews')}</p>
      )}
    </div>
  );
};

export default ProductReviews;
