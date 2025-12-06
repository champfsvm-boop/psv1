import { useState, useEffect, useCallback } from 'react';
import { 
  Product, 
  ProductListState, 
  SearchCriteria, 
  PaginationOptions,
  ProductRepository,
  ProductSearchResult,
  ProductId
} from '../types';

// 默认分页选项
const DEFAULT_PAGINATION: PaginationOptions = {
  page: 1,
  limit: 12,
  sortBy: 'dateAdded',
  sortOrder: 'desc'
};

// 默认搜索条件
const DEFAULT_SEARCH_CRITERIA: SearchCriteria = {
  inStock: true
};

/**
 * 商品列表Hook
 * 负责商品列表的数据获取、状态管理和业务逻辑
 */
export function useProductList(
  repository: ProductRepository,
  initialCriteria: Partial<SearchCriteria> = {}
) {
  // 状态管理
  const [state, setState] = useState<ProductListState>({
    products: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: DEFAULT_PAGINATION.limit,
      total: 0,
      totalPages: 0
    },
    filters: { ...DEFAULT_SEARCH_CRITERIA, ...initialCriteria }
  });

  // 搜索商品
  const searchProducts = useCallback(async (
    criteria: SearchCriteria,
    pagination: PaginationOptions = DEFAULT_PAGINATION
  ) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const result: ProductSearchResult = await repository.searchProducts(criteria);
      
      setState(prev => ({
        ...prev,
        products: result.products,
        loading: false,
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages
        },
        filters: criteria
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to search products'
      }));
    }
  }, [repository]);

  // 加载第一页
  const loadFirstPage = useCallback(() => {
    searchProducts(state.filters, DEFAULT_PAGINATION);
  }, [searchProducts, state.filters]);

  // 加载指定页
  const loadPage = useCallback((page: number) => {
    const pagination: PaginationOptions = {
      ...DEFAULT_PAGINATION,
      page
    };
    searchProducts(state.filters, pagination);
  }, [searchProducts, state.filters]);

  // 更新搜索条件
  const updateFilters = useCallback((newFilters: Partial<SearchCriteria>) => {
    const updatedFilters = { ...state.filters, ...newFilters };
    searchProducts(updatedFilters, DEFAULT_PAGINATION);
  }, [searchProducts, state.filters]);

  // 重置过滤器
  const resetFilters = useCallback(() => {
    searchProducts(DEFAULT_SEARCH_CRITERIA, DEFAULT_PAGINATION);
  }, [searchProducts]);

  // 初始化加载
  useEffect(() => {
    loadFirstPage();
  }, []); // 只在组件挂载时执行一次

  return {
    // 状态
    ...state,
    
    // 操作方法
    actions: {
      searchProducts,
      loadPage,
      loadFirstPage,
      updateFilters,
      resetFilters
    },
    
    // 计算属性
    computed: {
      hasProducts: state.products.length > 0,
      isFirstPage: state.pagination.page === 1,
      isLastPage: state.pagination.page >= state.pagination.totalPages,
      totalPages: state.pagination.totalPages,
      currentPage: state.pagination.page,
      totalProducts: state.pagination.total
    }
  };
}

/**
 * 精选商品Hook
 * 用于首页展示精选商品
 */
export function useFeaturedProducts(
  repository: ProductRepository,
  limit: number = 8
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadFeaturedProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const featuredProducts = await repository.findFeaturedProducts(limit);
      setProducts(featuredProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load featured products');
    } finally {
      setLoading(false);
    }
  }, [repository, limit]);

  useEffect(() => {
    loadFeaturedProducts();
  }, [loadFeaturedProducts]);

  return {
    products,
    loading,
    error,
    reload: loadFeaturedProducts
  };
}

/**
 * 相关商品Hook
 * 用于商品详情页展示相关商品
 */
export function useRelatedProducts(
  repository: ProductRepository,
  productId: ProductId,
  limit: number = 4
) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRelatedProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const relatedProducts = await repository.findRelatedProducts(productId, limit);
      setProducts(relatedProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load related products');
    } finally {
      setLoading(false);
    }
  }, [repository, productId, limit]);

  useEffect(() => {
    if (productId) {
      loadRelatedProducts();
    }
  }, [loadRelatedProducts, productId]);

  return {
    products,
    loading,
    error,
    reload: loadRelatedProducts
  };
}