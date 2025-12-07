import React from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import Breadcrumbs from '../../components/Breadcrumbs';

type LegalTopic = 'privacy' | 'terms' | 'returns';

const LegalPage: React.FC = () => {
  const { t } = useTranslation();
  const { topic } = useParams<{ topic: string }>();

  const isValidTopic = (t: string | undefined): t is LegalTopic => {
    return t === 'privacy' || t === 'terms' || t === 'returns';
  };
  
  const content = isValidTopic(topic) 
    ? { title: t(`legal.${topic}.title`), text: t(`legal.${topic}.p1`) }
    : { title: 'Not Found', text: t('legal.notFound') };

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: content.title },
  ];

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6">{content.title}</h1>
        <div className="prose prose-slate max-w-none">
          <p>{content.text}</p>
          {/* In a real application, more paragraphs or structured content would go here */}
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
