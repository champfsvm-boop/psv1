
import React from 'react';

const ProductSkeleton: React.FC = () => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image Skeleton */}
        <div className="animate-shimmer rounded-lg w-full h-80 md:h-96"></div>
        
        {/* Details Skeleton */}
        <div>
          <div className="h-4 animate-shimmer rounded w-1/4 mb-4"></div>
          <div className="h-10 animate-shimmer-dark rounded w-3/4 mb-4"></div>
          <div className="flex items-center space-x-2 mb-6">
            <div className="h-6 animate-shimmer rounded w-24"></div>
            <div className="h-4 animate-shimmer rounded w-20"></div>
          </div>
          <div className="h-20 animate-shimmer rounded w-full mb-6"></div>
          <div className="h-12 animate-shimmer-dark rounded w-1/2 mb-6"></div>
          <div className="h-14 animate-shimmer rounded-lg w-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;