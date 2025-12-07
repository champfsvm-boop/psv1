import React from 'react';
import {
  Product,
  ProductCardProps,
  TagType
} from '../types';

/**
 * 商品卡片组件
 * 基于DDD设计的可复用商品展示组件
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  onAddToCart,
  onAddToWishlist,
  variant = 'default'
}) => {
  // 计算折扣信息
  const hasDiscount = product.originalPrice && 
                     product.originalPrice.amount > product.price.amount;
  
  const discountPercentage = hasDiscount
    ? Math.round(((product.originalPrice!.amount - product.price.amount) / 
                  product.originalPrice!.amount) * 100)
    : 0;

  // 处理图片加载错误
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = '/images/placeholder-product.jpg';
  };

  // 渲染标签
  const renderTags = () => (
    <div className="absolute top-2 left-2 flex flex-wrap gap-1 z-10">
      {product.tags.map((tag, index) => (
        <span
          key={index}
          className={`px-2 py-1 text-xs font-semibold rounded ${
            tag.type === TagType.NEW 
              ? 'bg-green-100 text-green-800'
              : tag.type === TagType.HOT
              ? 'bg-red-100 text-red-800'
              : tag.type === TagType.SALE
              ? 'bg-orange-100 text-orange-800'
              : tag.type === TagType.FEATURED
              ? 'bg-purple-100 text-purple-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {tag.text}
        </span>
      ))}
      {hasDiscount && (
        <span className="bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
          -{discountPercentage}%
        </span>
      )}
    </div>
  );

  // 渲染评分
  const renderRating = () => (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${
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
      <span className="text-sm text-gray-600">
        {product.rating.value} ({product.rating.count})
      </span>
    </div>
  );

  // 渲染价格
  const renderPrice = () => (
    <div className="flex items-center gap-2">
      <span className="text-lg font-bold text-gray-900">
        ¥{product.price.amount}
      </span>
      {hasDiscount && (
        <span className="text-sm text-gray-500 line-through">
          ¥{product.originalPrice!.amount}
        </span>
      )}
    </div>
  );

  // 渲染库存状态
  const renderStockStatus = () => (
    <div className={`text-sm ${
      product.stock > 0 
        ? 'text-green-600' 
        : 'text-red-600'
    }`}>
      {product.stock > 0 
        ? `库存: ${product.stock}` 
        : '缺货'
      }
    </div>
  );

  // 渲染操作按钮
  const renderActions = () => (
    <div className="flex gap-2 mt-3">
      <button
        onClick={() => onViewDetails?.(product)}
        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
      >
        查看详情
      </button>
      {onAddToCart && product.stock > 0 && (
        <button
          onClick={() => onAddToCart(product, 1)}
          className="flex-1 bg-orange-500 text-white py-2 px-4 rounded-md hover:bg-orange-600 transition-colors text-sm font-medium"
        >
          加入购物车
        </button>
      )}
      {onAddToWishlist && (
        <button
          onClick={() => onAddToWishlist(product)}
          className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          title="添加到心愿单"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      )}
    </div>
  );

  // 紧凑模式渲染
  if (variant === 'compact') {
    return (
      <div className="flex gap-3 p-3 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
        <div className="relative w-20 h-20 flex-shrink-0">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded"
            onError={handleImageError}
          />
          {renderTags()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-gray-900 truncate">
            {product.name}
          </h3>
          {renderRating()}
          {renderPrice()}
          {renderStockStatus()}
        </div>
      </div>
    );
  }

  // 默认/网格模式渲染
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-square">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
        {renderTags()}
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {product.description}
          </p>
        </div>

        {renderRating()}
        {renderPrice()}
        {renderStockStatus()}
        {renderActions()}
      </div>
    </div>
  );
};

export default ProductCard;