import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useWishlistStore } from '../../infrastructure/storage/wishlistStore';
import { getProductsByIds } from '../../services/productService';
import { Product } from '../../types';
import ProductCard from '../../components/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import { HeartIcon } from '@heroicons/react/24/outline';
import Breadcrumbs from '../../components/Breadcrumbs';

const WishlistPage: React.FC = () => {
  const { t } = useTranslation();
  const { ids } = useWishlistStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchWishlistProducts = async () => {
      if (ids.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const productData = await getProductsByIds(ids);
        setProducts(productData);
      } catch (error) {
        console.error("Failed to fetch wishlist products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWishlistProducts();
  }, [ids]);
  
  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: t('wishlist.title') },
  ];

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8">{t('wishlist.title')}</h1>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="stagger-item"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 flex flex-col items-center">
          <HeartIcon className="mx-auto h-16 w-16 text-slate-400" aria-hidden="true" />
          <h2 className="mt-6 text-3xl font-bold text-slate-800">{t('wishlist.emptyTitle')}</h2>
          <p className="mt-2 text-slate-500">{t('wishlist.emptyMessage')}</p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
          >
            {t('cart.continueShopping')}
          </Link>
        </div>
      )}
    </div>
  );
};

export default WishlistPage;