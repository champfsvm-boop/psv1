import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Search from './Search';
import LanguageSwitcher from './LanguageSwitcher';
import CartIcon from './CartIcon';
import ProfileIcon from './ProfileIcon';
import { useAuthStore } from '../infrastructure/storage/authStore';
import WishlistIcon from './WishlistIcon';


const Header: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-sky-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                </svg>
                <span>{t('header.brand')}</span>
              </Link>
            </div>
            <nav className="hidden md:flex items-baseline space-x-4 ml-10">
              <Link to="/category/Instruments" className="text-sm font-medium text-slate-700 hover:text-sky-600 transition-colors px-3 py-2 rounded-md">
                {t('header.nav.instruments')}
              </Link>
              <Link to="/category/Audio" className="text-sm font-medium text-slate-700 hover:text-sky-600 transition-colors px-3 py-2 rounded-md">
                {t('header.nav.audio')}
              </Link>
            </nav>
          </div>
          <div className="flex-1 flex justify-center px-4 sm:px-8">
            <Search />
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <LanguageSwitcher />

            {isAuthenticated ? (
              <ProfileIcon />
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                 <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-sky-600 px-3 py-1.5 rounded-md hover:bg-slate-100 transition-colors">
                  {t('header.login')}
                </Link>
                <Link to="/register" className="text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 px-3 py-1.5 rounded-md transition-colors">
                  {t('header.register')}
                </Link>
              </div>
            )}
            
            <div className="w-px h-6 bg-slate-200"></div>
            <CartIcon />
            <WishlistIcon />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;