import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getReviewsByAuthor } from '../../services/userService';
import { Review } from '../../types';
import LoadingSpinner from '../LoadingSpinner';
import StarRating from '../StarRating';

interface MyReviewsProps {
  authorName: string;
}

const MyReviews: React.FC<MyReviewsProps> = ({ authorName }) => {
  const { t } = useTranslation();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true);
        const userReviews = await getReviewsByAuthor(authorName);
        setReviews(userReviews);
      } catch (error) {
        console.error('Failed to fetch user reviews:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [authorName]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800">{t('profile.reviews.title')}</h2>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <div key={review.id} className="bg-white p-5 rounded-lg shadow-md">
            <div className="flex justify-between items-start">
              <div>
                <StarRating rating={review.rating} />
                <p className="text-sm text-slate-500 mt-1 mb-3">{new Date(review.date).toLocaleDateString()}</p>
                <p className="text-slate-700 leading-relaxed">{review.comment}</p>
              </div>
              <Link to={`/products/${review.productId}`} className="text-sm font-medium text-sky-600 hover:underline flex-shrink-0 ml-4">
                {t('profile.reviews.viewProduct')}
              </Link>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-10 bg-white rounded-lg shadow-md">
          <p className="text-slate-500">{t('profile.reviews.noReviews')}</p>
        </div>
      )}
    </div>
  );
};

export default MyReviews;