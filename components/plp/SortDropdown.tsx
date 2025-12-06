import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SortDropdown: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const sortOptions = [
    { value: 'relevance', label: t('plp.sort.relevance') },
    { value: 'price-asc', label: t('plp.sort.priceAsc') },
    { value: 'price-desc', label: t('plp.sort.priceDesc') },
    { value: 'rating-desc', label: t('plp.sort.ratingDesc') },
    { value: 'newest', label: t('plp.sort.newest') },
  ];

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSort = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (newSort === 'relevance') {
      newParams.delete('sort');
    } else {
      newParams.set('sort', newSort);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="flex items-center">
      <label htmlFor="sort-by" className="text-sm font-medium text-slate-700 mr-2">{t('plp.sort.label')}</label>
      <select
        id="sort-by"
        name="sort-by"
        value={searchParams.get('sort') || 'relevance'}
        onChange={handleSortChange}
        className="rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
      >
        {sortOptions.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
};

export default SortDropdown;
