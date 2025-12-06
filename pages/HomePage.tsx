import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProducts } from '../services/productService';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const productData = await getProducts();
        setProducts(productData);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return products;
    }
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-center py-20 px-6 rounded-2xl shadow-2xl mb-12 flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t('home.heroTitle')}</h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          {t('home.heroSubtitle')}
        </p>
        <Link 
          to="/campaign/summer-sale"
          className="mt-8 inline-block bg-white text-sky-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-slate-100 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 transform hover:scale-105"
        >
          {t('home.heroAction')}
        </Link>
      </div>

      {/* Products Section */}
      <h2 className="text-3xl font-bold mb-8 text-center text-slate-700">
        {searchQuery ? t('home.searchResultsFor', { query: searchQuery }) : t('home.featuredProducts')}
      </h2>
      {loading ? (
        <LoadingSpinner />
      ) : (
        filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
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
          <div className="text-center py-16 flex flex-col items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <h3 className="mt-4 text-2xl font-semibold text-slate-700">{t('home.noProductsFound')}</h3>
            <p className="text-slate-500 mt-2">{t('home.noProductsHint')}</p>
          </div>
        )
      )}
    </div>
  );
};

export default HomePage;