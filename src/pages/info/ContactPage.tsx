import React from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../../components/Breadcrumbs';
import { MapPinIcon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';

const ContactPage: React.FC = () => {
  const { t } = useTranslation();

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: t('contact.title') },
  ];
  
  const ContactInfo: React.FC<{icon: React.ReactNode, title: string, children: React.ReactNode}> = ({ icon, title, children }) => (
    <div className="flex">
        <div className="flex-shrink-0">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-sky-500 text-white">
                {icon}
            </div>
        </div>
        <div className="ml-4">
            <h3 className="text-lg font-medium text-slate-900">{title}</h3>
            <div className="mt-2 text-base text-slate-600 space-y-1">{children}</div>
        </div>
    </div>
  );

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-6xl mx-auto">
        <div className="text-center">
            <h1 className="text-3xl font-extrabold text-slate-900">{t('contact.title')}</h1>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-slate-600">{t('contact.subtitle')}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
                <ContactInfo icon={<MapPinIcon className="h-6 w-6" />} title={t('contact.addressTitle')}>
                    <p>{t('contact.addressLine1')}</p>
                    <p>{t('contact.addressLine2')}</p>
                </ContactInfo>
                <ContactInfo icon={<EnvelopeIcon className="h-6 w-6" />} title={t('contact.emailTitle')}>
                    <a href={`mailto:${t('contact.email')}`} className="hover:text-sky-600">{t('contact.email')}</a>
                </ContactInfo>
                <ContactInfo icon={<PhoneIcon className="h-6 w-6" />} title={t('contact.phoneTitle')}>
                    <p>{t('contact.phone')}</p>
                </ContactInfo>
            </div>
            {/* Contact Form */}
            <div>
                 <h2 className="text-2xl font-bold text-slate-800 mb-6">{t('contact.formTitle')}</h2>
                 <form onSubmit={e => e.preventDefault()} className="space-y-6">
                     <div>
                         <label htmlFor="name" className="sr-only">{t('contact.nameLabel')}</label>
                         <input type="text" id="name" placeholder={t('contact.nameLabel')} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
                     </div>
                     <div>
                         <label htmlFor="email" className="sr-only">{t('contact.emailLabel')}</label>
                         <input type="email" id="email" placeholder={t('contact.emailLabel')} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
                     </div>
                     <div>
                         <label htmlFor="message" className="sr-only">{t('contact.messageLabel')}</label>
                         <textarea id="message" rows={4} placeholder={t('contact.messageLabel')} className="block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"></textarea>
                     </div>
                     <div className="text-right">
                         <button type="submit" className="w-full sm:w-auto bg-sky-600 border border-transparent rounded-md shadow-sm py-3 px-8 text-base font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
                            {t('contact.sendButton')}
                         </button>
                     </div>
                 </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
