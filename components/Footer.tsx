import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  const FooterLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <li>
      <a href={`/#${to}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors duration-300">
        {children}
      </a>
    </li>
  );

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8">
          {/* Brand & Newsletter */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
             <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                </svg>
                <span>{t('header.brand')}</span>
              </Link>
            <p className="mt-4 text-slate-400 text-sm max-w-sm">{t('footer.newsletter.subtitle')}</p>
            <form className="mt-4 flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder={t('footer.newsletter.placeholder')}
                className="w-full px-4 py-2 text-sm text-slate-900 bg-slate-100 border border-slate-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-sky-600 text-white font-semibold text-sm rounded-r-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {t('footer.newsletter.subscribe')}
              </button>
            </form>
          </div>
          
          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Nav Links */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <h3 className="font-semibold text-white tracking-wider uppercase">{t('footer.nav.company')}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <FooterLink to="/about">{t('footer.nav.about')}</FooterLink>
              <FooterLink to="/contact">{t('footer.nav.contact')}</FooterLink>
            </ul>
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <h3 className="font-semibold text-white tracking-wider uppercase">{t('footer.nav.help')}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <FooterLink to="/faq">{t('footer.nav.faq')}</FooterLink>
              <FooterLink to="/legal/returns">{t('footer.nav.returns')}</FooterLink>
            </ul>
          </div>
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <h3 className="font-semibold text-white tracking-wider uppercase">{t('footer.nav.legal')}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <FooterLink to="/legal/privacy">{t('footer.nav.privacy')}</FooterLink>
              <FooterLink to="/legal/terms">{t('footer.nav.terms')}</FooterLink>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-slate-700 text-center text-sm text-slate-400">
          <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;