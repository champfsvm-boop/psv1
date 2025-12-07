import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const Search: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  // Sync input with URL search params (e.g., when using back/forward buttons)
  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);

    // If user is on a different page, navigate to home to show results
    if (location.pathname !== '/') {
      navigate('/');
    }

    const newSearchParams = new URLSearchParams(searchParams);
    if (newQuery) {
        newSearchParams.set('q', newQuery);
    } else {
        newSearchParams.delete('q');
    }
    setSearchParams(newSearchParams);
  };

  return (
    <div className="relative w-full max-w-xs lg:max-w-md">
      <input
        type="text"
        name="search"
        id="search"
        placeholder={t('search.placeholder')}
        value={query}
        onChange={handleSearch}
        aria-label={t('search.placeholder')}
        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
      />
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
      </div>
    </div>
  );
};

export default Search;