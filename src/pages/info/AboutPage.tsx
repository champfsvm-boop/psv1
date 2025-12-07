import React from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../../components/Breadcrumbs';

const AboutPage: React.FC = () => {
  const { t } = useTranslation();

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: t('about.title') },
  ];

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">{t('about.title')}</h1>
        <div className="prose prose-slate max-w-none">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
