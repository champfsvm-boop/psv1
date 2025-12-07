import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import StarRating from '../StarRating';

const FilterSidebar: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(name, value);
    } else {
      newParams.delete(name);
    }
    setSearchParams(newParams);
  };

  const handleRatingChange = (rating: number) => {
    const newParams = new URLSearchParams(searchParams);
    if (searchParams.get('minRating') === String(rating)) {
      newParams.delete('minRating');
    } else {
      newParams.set('minRating', String(rating));
    }
    setSearchParams(newParams);
  };

  const currentMinRating = Number(searchParams.get('minRating')) || 0;
  const ratingLevels = [4, 3, 2, 1];

  return (
    <aside className="w-full lg:w-64">
      <div className="sticky top-24 space-y-8">
        <h2 className="text-2xl font-bold text-slate-800">{t('plp.filters.title')}</h2>
        
        {/* Price Filter */}
        <div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">{t('plp.filters.priceRange')}</h3>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              name="minPrice"
              value={searchParams.get('minPrice') || ''}
              onChange={handlePriceChange}
              placeholder={t('plp.filters.min')}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
              aria-label={t('plp.filters.minPrice')}
            />
            <span>-</span>
            <input
              type="number"
              name="maxPrice"
              value={searchParams.get('maxPrice') || ''}
              onChange={handlePriceChange}
              placeholder={t('plp.filters.max')}
              className="w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
              aria-label={t('plp.filters.maxPrice')}
            />
          </div>
        </div>

        {/* Rating Filter */}
        <div>
          <h3 className="text-lg font-semibold text-slate-700 mb-4">{t('plp.filters.rating')}</h3>
          <div className="space-y-2">
            {ratingLevels.map((level) => (
              <button
                key={level}
                onClick={() => handleRatingChange(level)}
                className={`w-full flex items-center justify-between p-2 rounded-md transition-colors text-left ${
                  currentMinRating === level ? 'bg-sky-100' : 'hover:bg-slate-100'
                }`}
              >
                <StarRating rating={level} />
                <span className={`text-sm font-medium ${
                  currentMinRating === level ? 'text-sky-700' : 'text-slate-600'
                }`}>
                  {t('plp.filters.andUp')}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
