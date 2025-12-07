import { useState, useEffect, useCallback } from 'react';
import {
  Product,
  ProductReview,
  ProductId,
  ProductAddedToWishlist,
  ProductViewed,
  ProductRepository,
  ProductDetailState
} from '../../../features/product-catalog/types';

/**
 * 商品详情Hook
 * 负责商品详情页的数据获取、状态管理和业务逻辑
 */
export function useProductDetail(
  repository: ProductRepository,
  productId: ProductId | null,
  options: {
    loadReviews?: boolean;
    loadRelatedProducts?: boolean;
    trackView?: boolean;
  } = {}
) {
  const {
    loadReviews = true,
    loadRelatedProducts = true,
    trackView = true
  } = options;

  // 状态管理
  const [state, setState] = useState<ProductDetailState>({
    product: null,
    loading: false,
    error: null,
    selectedImageIndex: 0,
    quantity: 1,
    reviews: [],
    relatedProducts: []
  });

  // 加载商品详情
  const loadProduct = useCallback(async (id: ProductId) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const product = await repository.findById(id);
      
      if (!product) {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Product not found'
        }));
        return;
      }

      setState(prev => ({
        ...prev,
        product,
        loading: false,
        selectedImageIndex: 0,
        quantity: 1
      }));

      // 触发商品查看事件
      if (trackView) {
        const event: ProductViewed = {
          type: 'PRODUCT_VIEWED',
          productId: id,
          timestamp: new Date()
        };
        // 这里可以集成事件总线或分析服务
        console.log('Product viewed:', event);
      }

    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to load product'
      }));
    }
  }, [repository, trackView]);

  // 选择图片
  const selectImage = useCallback((index: number) => {
    setState(prev => ({ ...prev, selectedImageIndex: index }));
  }, []);

  // 下一张图片
  const nextImage = useCallback(() => {
    if (!state.product) return;
    
    setState(prev => {
      const nextIndex = (prev.selectedImageIndex + 1) % prev.product!.images.length;
      return { ...prev, selectedImageIndex: nextIndex };
    });
  }, [state.product]);

  // 上一张图片
  const previousImage = useCallback(() => {
    if (!state.product) return;
    
    setState(prev => {
      const prevIndex = prev.selectedImageIndex === 0 
        ? prev.product!.images.length - 1 
        : prev.selectedImageIndex - 1;
      return { ...prev, selectedImageIndex: prevIndex };
    });
  }, [state.product]);

  // 更新数量
  const updateQuantity = useCallback((quantity: number) => {
    if (!state.product) return;
    
    const validQuantity = Math.min(Math.max(1, quantity), state.product.stock);
    setState(prev => ({ ...prev, quantity: validQuantity }));
  }, [state.product]);

  // 增加数量
  const increaseQuantity = useCallback(() => {
    updateQuantity(state.quantity + 1);
  }, [state.quantity, updateQuantity]);

  // 减少数量
  const decreaseQuantity = useCallback(() => {
    updateQuantity(state.quantity - 1);
  }, [state.quantity, updateQuantity]);

  // 添加到心愿单
  const addToWishlist = useCallback((userId: string) => {
    if (!state.product) return;

    const event: ProductAddedToWishlist = {
      type: 'PRODUCT_ADDED_TO_WISHLIST',
      productId: state.product.id,
      userId,
      timestamp: new Date()
    };
    
    // 这里可以集成心愿单服务和事件总线
    console.log('Added to wishlist:', event);
    
    // 可以显示成功提示
    return event;
  }, [state.product]);

  // 检查是否可以添加到购物车
  const canAddToCart = useCallback(() => {
    return state.product && state.product.stock > 0 && state.quantity > 0;
  }, [state.product, state.quantity]);

  // 重置状态
  const reset = useCallback(() => {
    setState({
      product: null,
      loading: false,
      error: null,
      selectedImageIndex: 0,
      quantity: 1,
      reviews: [],
      relatedProducts: []
    });
  }, []);

  // 当productId变化时重新加载
  useEffect(() => {
    if (productId) {
      loadProduct(productId);
    } else {
      reset();
    }
  }, [productId, loadProduct, reset]);

  return {
    // 状态
    ...state,
    
    // 操作方法
    actions: {
      loadProduct,
      selectImage,
      nextImage,
      previousImage,
      updateQuantity,
      increaseQuantity,
      decreaseQuantity,
      addToWishlist,
      reset
    },
    
    // 计算属性
    computed: {
      canAddToCart: canAddToCart(),
      currentImage: state.product?.images[state.selectedImageIndex],
      hasImages: state.product?.images.length > 0,
      isInStock: state.product?.stock > 0,
      hasDiscount: state.product?.originalPrice && 
                   state.product.originalPrice.amount > state.product.price.amount,
      discountPercentage: state.product?.originalPrice && state.product.price
        ? Math.round(((state.product.originalPrice.amount - state.product.price.amount) / 
                      state.product.originalPrice.amount) * 100)
        : 0
    }
  };
}

/**
 * 商品评价Hook
 * 专门处理商品评价的逻辑
 */
export function useProductReviews(
  repository: ProductRepository,
  productId: ProductId | null
) {
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReviews = useCallback(async () => {
    if (!productId) return;

    setLoading(true);
    setError(null);

    try {
      // 这里需要在repository中添加获取评价的方法
      // const productReviews = await repository.getProductReviews(productId);
      // 临时模拟数据
      const productReviews: ProductReview[] = [];
      setReviews(productReviews);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load reviews');
    } finally {
      setLoading(false);
    }
  }, [productId, repository]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  return {
    reviews,
    loading,
    error,
    reload: loadReviews
  };
}