import React, { useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProductList } from '../../features/product-catalog/hooks/useProductList';
import { productRepository } from '../../features/product-catalog/services/productRepository';
import { SearchCriteria, TagType } from '../../features/product-catalog/types';
import ProductCard from '../../features/product-catalog/components/ProductCard';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Breadcrumbs from '../../../components/Breadcrumbs';
import FilterSidebar from '../../../components/plp/FilterSidebar';
import SortDropdown from '../../../components/plp/SortDropdown';

/**
 * 商品列表页面 - 重构版本
 * 
 * 基于DDD设计原则的重构：
 * 1. 业务逻辑抽离到useProductList Hook
 * 2. 使用领域类型确保类型安全
 * 3. 组件职责单一，只负责UI渲染
 * 4. 可测试性和可维护性大幅提升
 */
const ProductListPage: React.FC = () => {
  const { t } = useTranslation();
  const { categoryName } = useParams<{ categoryName: string }>();
  const [searchParams] = useSearchParams();

  // 构建搜索条件
  const buildSearchCriteria = (): SearchCriteria => {
    // 价格范围
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    // 最低评分
    const minRating = searchParams.get('minRating');

    // 标签过滤
    const tagParam = searchParams.get('tag');
    let tags: TagType[] | undefined;
    if (tagParam) {
      try {
        tags = [tagParam as TagType];
      } catch {
        // 忽略无效的标签类型
      }
    }

    // 搜索关键词
    const query = searchParams.get('q');

    // 排序参数
    const sortBy = searchParams.get('sortBy');
    const sortOrder = searchParams.get('sortOrder') as 'asc' | 'desc' | undefined;

    return {
      query: query || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      rating: minRating ? Number(minRating) : undefined,
      tags,
      inStock: true, // 默认只显示有货商品
      sortBy,
      sortOrder
    };
  };

  // 使用领域Hook管理状态和业务逻辑
  const {
    products,
    loading,
    error,
    pagination,
    filters,
    actions,
    computed
  } = useProductList(productRepository, buildSearchCriteria());

  // 监听URL参数变化
  useEffect(() => {
    const newCriteria = buildSearchCriteria();
    actions.updateFilters(newCriteria);
  }, [searchParams]); // 依赖searchParams而不是actions

  // 处理商品点击事件
  const handleProductClick = (product: any) => {
    // 这里可以添加分析追踪等逻辑
    console.log('Product clicked:', product.name);
  };

  // 处理添加到购物车
  const handleAddToCart = (product: any, quantity: number) => {
    // 这里会调用购物车领域的服务
    console.log('Added to cart:', product.name, quantity);
  };

  // 处理添加到心愿单
  const handleAddToWishlist = (product: any) => {
    // 这里会调用心愿单领域的服务
    console.log('Added to wishlist:', product.name);
  };

  // 面包屑导航
  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: categoryName || t('plp.allProducts') },
  ];

  // 错误状态
  if (error) {
    return (
      <div className="text-center py-16">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
          <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-red-800">{t('errors.loadFailed')}</h3>
          <p className="mt-2 text-sm text-red-600">{error}</p>
          <button 
            onClick={actions.loadFirstPage}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            {t('actions.retry')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-700 capitalize">
          {t('plp.title', { category: categoryName || t('plp.allProducts') })}
        </h1>
        <div className="text-sm text-gray-600">
          {computed.totalProducts > 0 && (
            <span>{t('plp.showing', { 
              count: products.length, 
              total: computed.totalProducts 
            })}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* 筛选侧边栏 */}
        <FilterSidebar />

        {/* 主内容区域 */}
        <main className="lg:col-span-3">
          {/* 顶部工具栏 */}
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm text-gray-600">
              {computed.totalProducts === 0 && !loading && (
                <span>{t('plp.noProductsFound')}</span>
              )}
            </div>
            <SortDropdown />
          </div>

          {/* 商品列表 */}
          {loading ? (
            <LoadingSpinner />
          ) : computed.hasProducts ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className="stagger-item"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ProductCard 
                      product={product}
                      onViewDetails={handleProductClick}
                      onAddToCart={handleAddToCart}
                      onAddToWishlist={handleAddToWishlist}
                      variant="default"
                    />
                  </div>
                ))}
              </div>

              {/* 分页控件 */}
              {computed.totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8">
                  <button
                    onClick={() => actions.loadPage(computed.currentPage - 1)}
                    disabled={computed.isFirstPage}
                    className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                  >
                    {t('pagination.previous')}
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: Math.min(5, computed.totalPages) }, (_, i) => {
                      let pageNum;
                      if (computed.totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (computed.currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (computed.currentPage >= computed.totalPages - 2) {
                        pageNum = computed.totalPages - 4 + i;
                      } else {
                        pageNum = computed.currentPage - 2 + i;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() => actions.loadPage(pageNum)}
                          className={`px-3 py-1 rounded ${
                            pageNum === computed.currentPage
                              ? 'bg-blue-600 text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => actions.loadPage(computed.currentPage + 1)}
                    disabled={computed.isLastPage}
                    className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                  >
                    {t('pagination.next')}
                  </button>
                </div>
              )}
            </>
          ) : (
            /* 空状态 */
            <div className="text-center py-16 flex flex-col items-center bg-white rounded-lg shadow-md">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="mx-auto h-12 w-12 text-slate-400" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
              <h3 className="mt-4 text-2xl font-semibold text-slate-700">
                {t('plp.noProductsFound')}
              </h3>
              <p className="text-slate-500 mt-2">
                {t('plp.noProductsHint')}
              </p>
              <button
                onClick={actions.resetFilters}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                {t('actions.resetFilters')}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListPage;