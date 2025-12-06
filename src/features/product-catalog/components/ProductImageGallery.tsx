import React, { useState, useEffect } from 'react';
import { ProductImage, ProductImageGalleryProps } from '../types';

/**
 * 商品图片画廊组件
 * 支持缩略图导航、全屏查看等功能
 */
export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  selectedImageIndex,
  onImageSelect
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenIndex, setFullscreenIndex] = useState(0);

  // 当前选中的图片
  const currentImage = images[selectedImageIndex];

  // 处理键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreen) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'Escape':
          setIsFullscreen(false);
          break;
      }
    };

    if (isFullscreen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreen]);

  // 下一张图片
  const handleNext = () => {
    const nextIndex = (selectedImageIndex + 1) % images.length;
    onImageSelect(nextIndex);
    if (isFullscreen) {
      setFullscreenIndex(nextIndex);
    }
  };

  // 上一张图片
  const handlePrevious = () => {
    const prevIndex = selectedImageIndex === 0 ? images.length - 1 : selectedImageIndex - 1;
    onImageSelect(prevIndex);
    if (isFullscreen) {
      setFullscreenIndex(prevIndex);
    }
  };

  // 打开全屏
  const openFullscreen = (index: number) => {
    setFullscreenIndex(index);
    setIsFullscreen(true);
  };

  // 关闭全屏
  const closeFullscreen = () => {
    setIsFullscreen(false);
  };

  // 渲染主图片
  const renderMainImage = () => (
    <div className="relative aspect-square bg-gray-100 overflow-hidden rounded-lg">
      <img
        src={currentImage?.url || '/images/placeholder-product.jpg'}
        alt={currentImage?.altText || 'Product image'}
        className="w-full h-full object-cover cursor-pointer"
        onClick={() => openFullscreen(selectedImageIndex)}
        onError={(e) => {
          e.currentTarget.src = '/images/placeholder-product.jpg';
        }}
      />
      
      {/* 导航按钮 */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrevious}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
            aria-label="Next image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* 图片指示器 */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
          {selectedImageIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );

  // 渲染缩略图
  const renderThumbnails = () => (
    <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
      {images.map((image, index) => (
        <button
          key={image.id}
          onClick={() => onImageSelect(index)}
          className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
            index === selectedImageIndex
              ? 'border-blue-500 ring-2 ring-blue-200'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <img
            src={image.url}
            alt={image.altText}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = '/images/placeholder-product.jpg';
            }}
          />
        </button>
      ))}
    </div>
  );

  // 渲染全屏画廊
  const renderFullscreenGallery = () => {
    if (!isFullscreen) return null;

    const currentFullscreenImage = images[fullscreenIndex];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
        {/* 关闭按钮 */}
        <button
          onClick={closeFullscreen}
          className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
          aria-label="Close fullscreen"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* 全屏图片 */}
        <div className="relative max-w-full max-h-full p-8">
          <img
            src={currentFullscreenImage?.url || '/images/placeholder-product.jpg'}
            alt={currentFullscreenImage?.altText || 'Product image'}
            className="max-w-full max-h-full object-contain"
            onError={(e) => {
              e.currentTarget.src = '/images/placeholder-product.jpg';
            }}
          />

          {/* 图片信息 */}
          {currentFullscreenImage?.altText && (
            <div className="absolute bottom-4 left-4 text-white bg-black/50 px-3 py-2 rounded">
              {currentFullscreenImage.altText}
            </div>
          )}

          {/* 全屏导航 */}
          {images.length > 1 && (
            <>
              <button
                onClick={() => setFullscreenIndex(prev => prev === 0 ? images.length - 1 : prev - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
                aria-label="Previous image"
              >
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setFullscreenIndex(prev => (prev + 1) % images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
                aria-label="Next image"
              >
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* 全屏缩略图 */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setFullscreenIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === fullscreenIndex
                    ? 'bg-white w-8'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center text-gray-500">
          <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p>暂无图片</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {renderMainImage()}
      {images.length > 1 && renderThumbnails()}
      {renderFullscreenGallery()}
    </>
  );
};

export default ProductImageGallery;