

import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import StarRating from './StarRating';
import AddToWishlistButton from './AddToWishlistButton';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const getTagClasses = (tagType: Product['tag_type']) => {
    switch (tagType) {
      case 'new':
        return 'bg-sky-500';
      case 'hot':
        return 'bg-rose-500';
      case 'sale':
        return 'bg-emerald-500';
      default:
        return 'bg-slate-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group flex flex-col">
      <div className="relative">
        <AddToWishlistButton productId={product.id} className="absolute top-2 left-2 z-10 bg-white/70 backdrop-blur-sm hover:bg-white" />
        <Link to={`/products/${product.id}`}>
          <div className="relative">
              <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
              <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              {product.tag_type && product.tag_str && (
                <div
                  className={`absolute top-3 right-3 px-2.5 py-1 text-xs font-bold text-white rounded-full shadow-lg ${getTagClasses(product.tag_type)}`}
                >
                  {product.tag_str}
                </div>
              )}
          </div>
        </Link>
      </div>
      <Link to={`/products/${product.id}`} className="flex flex-col flex-grow">
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-slate-800 truncate">{product.name}</h3>
          <p className="text-sm text-slate-500 mt-1 h-10">{product.description}</p>
          <div className="mt-auto pt-4">
            <div className="flex justify-between items-center mb-2">
                <StarRating rating={product.rating} />
                <span className="text-xs font-semibold bg-sky-100 text-sky-800 px-2 py-1 rounded-full">{product.category}</span>
            </div>
            <p className="text-xl font-bold text-sky-600 text-right">${product.price.toFixed(2)}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;