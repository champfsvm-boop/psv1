import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProductsByCategory } from '../../services/productService';
import { Product } from '../../types';
import ProductCard from '../../components/ProductCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import Breadcrumbs from '../../components/Breadcrumbs';
import FilterSidebar from '../../components/plp/FilterSidebar';
import SortDropdown from '../../components/plp/SortDropdown';

const ProductListPage: React.FC = () => {
  const { t } = useTranslation();
  const { categoryName } = useParams<{ categoryName: string }>();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!categoryName) return;
      try {
        setLoading(true);
        const filters = {
          minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
          maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
          minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : undefined,
        };
        const sort = searchParams.get('sort') || 'relevance';

        const productData = await getProductsByCategory(categoryName, filters, sort);
        setProducts(productData);
      } catch (error) {
        console.error(`Failed to fetch products for category ${categoryName}:`, error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName, searchParams]);

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: categoryName || '' },
  ];

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <h1 className="text-3xl font-bold mb-8 text-slate-700 capitalize">
        {t('plp.title', { category: categoryName })}
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <FilterSidebar />
        <main className="lg:col-span-3">
          <div className="flex justify-end mb-4">
            <SortDropdown />
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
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
              <div className="text-center py-16 flex flex-col items-center bg-white rounded-lg shadow-md">
                 <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                </svg>
                <h3 className="mt-4 text-2xl font-semibold text-slate-700">{t('plp.noProductsFound')}</h3>
                <p className="text-slate-500 mt-2">{t('plp.noProductsHint')}</p>
              </div>
            )
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListPage;