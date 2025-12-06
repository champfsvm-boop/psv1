import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useProductDetail } from '../../features/product-catalog/hooks/useProductDetail';
import { productRepository } from '../../features/product-catalog/services/productRepository';
import { createProductId } from '../../features/product-catalog/types';
import ProductImageGallery from '../../features/product-catalog/components/ProductImageGallery';
import LoadingSpinner from '../../../components/LoadingSpinner';
import Breadcrumbs from '../../../components/Breadcrumbs';

/**
 * 商品详情页面 - 重构版本
 * 
 * 基于DDD设计原则：
 * 1. 业务逻辑完全抽离到Hook中
 * 2. 页面组件只负责UI布局和事件协调
 * 3. 类型安全，基于领域模型
 * 4. 错误处理和加载状态统一管理
 */
const ProductDetailPage: React.FC = () => {
  const { t } = useTranslation();
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  // 转换productId为领域类型
  const domainProductId = productId ? createProductId(productId) : null;

  // 使用领域Hook管理商品详情状态
  const {
    product,
    loading,
    error,
    selectedImageIndex,
    quantity,
    reviews,
    relatedProducts,
    actions,
    computed
  } = useProductDetail(productRepository, domainProductId, {
    loadReviews: true,
    loadRelatedProducts: true,
    trackView: true
  });

  // 处理添加到购物车
  const handleAddToCart = () => {
    if (!product || !computed.canAddToCart) return;

    // 这里会调用购物车领域的服务
    console.log('Adding to cart:', {
      productId: product.id,
      quantity,
      price: product.price
    });

    // 可以显示成功提示
    // toast.success(`${product.name} 已添加到购物车`);
  };

  // 处理添加到心愿单
  const handleAddToWishlist = () => {
    if (!product) return;

    // 这里需要用户ID，临时模拟
    const userId = 'user-123'; // 实际项目中从认证状态获取
    actions.addToWishlist(userId);
  };

  // 处理购买
  const handleBuyNow = () => {
    if (!product || !computed.canAddToCart) return;

    // 直接跳转到结账页面，并传递商品信息
    navigate('/checkout', {
      state: {
        items: [{
          productId: product.id,
          quantity,
          price: product.price
        }]
      }
    });
  };

  // 面包屑导航
  const crumbs = product ? [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: product.category.name, path: `/category/${product.category.slug}` },
    { name: product.name }
  ] : [];

  // 错误状态
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-red-800">{t('errors.productNotFound')}</h3>
            <p className="mt-2 text-sm text-red-600">{error}</p>
            <div className="mt-4 space-y-2">
              <button 
                onClick={() => navigate('/')}
                className="block w-full bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                {t('actions.backToHome')}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 加载状态
  if (loading || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 商品基本信息 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* 左侧：图片画廊 */}
          <div>
            <ProductImageGallery
              images={product.images}
              selectedImageIndex={selectedImageIndex}
              onImageSelect={actions.selectImage}
            />
          </div>

          {/* 右侧：商品信息 */}
          <div className="space-y-6">
            {/* 商品名称和标签 */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {product.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 text-sm font-semibold rounded-full ${
                      tag.type === 'new' 
                        ? 'bg-green-100 text-green-800'
                        : tag.type === 'hot'
                        ? 'bg-red-100 text-red-800'
                        : tag.type === 'sale'
                        ? 'bg-orange-100 text-orange-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {tag.text}
                  </span>
                ))}
              </div>
            </div>

            {/* 评分 */}
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-5 h-5 ${
                      star <= product.rating.value
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300 fill-current'
                    }`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600">
                {product.rating.value} ({product.rating.count} {t('product.reviews')})
              </span>
            </div>

            {/* 价格 */}
            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">
                  ¥{product.price.amount}
                </span>
                {computed.hasDiscount && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ¥{product.originalPrice!.amount}
                    </span>
                    <span className="bg-red-500 text-white px-2 py-1 text-sm font-semibold rounded">
                      -{computed.discountPercentage}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* 商品描述 */}
            <div>
              <h3 className="text-lg font-semibold mb-2">{t('product.description')}</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* 库存状态 */}
            <div className={`p-4 rounded-lg ${
              computed.isInStock 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  computed.isInStock ? 'bg-green-500' : 'bg-red-500'
                }`} />
                <span className={`font-medium ${
                  computed.isInStock ? 'text-green-800' : 'text-red-800'
                }`}>
                  {computed.isInStock 
                    ? `${t('product.inStock')}: ${product.stock}`
                    : t('product.outOfStock')
                  }
                </span>
              </div>
            </div>

            {/* 数量选择和操作按钮 */}
            {computed.isInStock && (
              <div className="space-y-4">
                {/* 数量选择 */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('product.quantity')}
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={actions.decreaseQuantity}
                      disabled={quantity <= 1}
                      className="p-2 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => actions.updateQuantity(Number(e.target.value))}
                      min="1"
                      max={product.stock}
                      className="w-20 text-center border border-gray-300 rounded-md px-3 py-2"
                    />
                    <button
                      onClick={actions.increaseQuantity}
                      disabled={quantity >= product.stock}
                      className="p-2 border border-gray-300 rounded-md disabled:opacity-50 hover:bg-gray-50"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-3">
                  <button
                    onClick={handleBuyNow}
                    disabled={!computed.canAddToCart}
                    className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-md hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {t('product.buyNow')}
                  </button>
                  <button
                    onClick={handleAddToCart}
                    disabled={!computed.canAddToCart}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {t('product.addToCart')}
                  </button>
                  <button
                    onClick={handleAddToWishlist}
                    className="p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    title={t('product.addToWishlist')}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* 商品详情 */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">{t('product.details')}</h3>
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">{t('product.sku')}</dt>
                  <dd className="mt-1 text-sm text-gray-900">{product.sku}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">{t('product.category')}</dt>
                  <dd className="mt-1 text-sm text-gray-900">{product.category.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">{t('product.dateAdded')}</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {new Date(product.dateAdded).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 商品详细描述 */}
        {product.longDescription && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4">{t('product.detailedDescription')}</h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {product.longDescription}
              </p>
            </div>
          </div>
        )}

        {/* 相关商品 */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">{t('product.relatedProducts')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/product/${relatedProduct.id}`)}
                >
                  <img
                    src={relatedProduct.imageUrl}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/images/placeholder-product.jpg';
                    }}
                  />
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">
                        ¥{relatedProduct.price.amount}
                      </span>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm text-gray-600">
                          {relatedProduct.rating.value}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;