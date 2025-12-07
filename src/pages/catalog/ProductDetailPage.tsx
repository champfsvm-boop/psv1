

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProductById, getReviewsByProductId } from '../../services/productService';
import { Product, Review } from '../../types';
import ProductSkeleton from '../../components/ProductSkeleton';
import { useCart } from '../../context/CartContext';
import StarRating from '../../components/StarRating';
import ProductReviews from '../../components/ProductReviews';
import { useAuthStore } from '../../infrastructure/storage/authStore';
import Breadcrumbs from '../../components/Breadcrumbs';
import AddToWishlistButton from '../../components/AddToWishlistButton';

const ProductDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuthStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProductData = async () => {
      if (id) {
        setLoading(true);
        try {
          const [productData, reviewsData] = await Promise.all([
            getProductById(id),
            getReviewsByProductId(id)
          ]);
          
          if (productData) {
            setProduct(productData);
          } else {
            setProduct(null);
          }
          setReviews(reviewsData);

        } catch (error) {
          console.error("Failed to fetch product data:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchProductData();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    if (isAuthenticated) {
      addItem(product);
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
      }, 3000); // Message disappears after 3 seconds
    } else {
      // Redirect to login, passing the current location to be redirected back
      navigate('/login', { state: { from: location } });
    }
  };

  if (loading) {
    return <ProductSkeleton />;
  }

  if (!product) {
    return <div className="text-center text-2xl font-bold">{t('product.notFound')}</div>;
  }

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: product.category, path: `/category/${product.category}` },
    { name: product.name },
  ];

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-md" />
          </div>
          <div className="flex flex-col space-y-6">
            <div>
              <span className="text-sm font-semibold bg-sky-100 text-sky-800 px-3 py-1 rounded-full">{product.category}</span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">{product.name}</h1>
              <div className="flex items-center space-x-2 mt-3">
                <StarRating rating={product.rating} />
                <span className="text-slate-500 text-sm">{t('product.reviews', { count: product.reviewCount })}</span>
              </div>
            </div>
            <p className="text-slate-600 text-base leading-relaxed">{product.longDescription}</p>
            <div>
              <span className="text-4xl font-bold text-sky-600">${product.price.toFixed(2)}</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-sky-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 active:translate-y-0">
                {t('product.addToCart')}
              </button>
              <div className="flex-shrink-0">
                <AddToWishlistButton productId={product.id} className="bg-slate-100 hover:bg-slate-200 p-4" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <ProductReviews reviews={reviews} />

      {/* Toast Notification */}
      <div
        role="alert"
        aria-live="assertive"
        className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-slate-900 text-white py-3 px-5 rounded-lg shadow-2xl transform transition-all duration-300 ease-in-out
          ${showConfirmation ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-medium text-sm">{t('product.addedToCart', { name: product.name })}</p>
      </div>
    </>
  );
};

export default ProductDetailPage;