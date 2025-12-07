import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Breadcrumbs from '../../components/Breadcrumbs';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

interface FaqItemProps {
  question: string;
  answer: string;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-lg text-slate-800">{question}</span>
        <ChevronDownIcon className={`h-6 w-6 text-slate-500 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-5 pr-4">
            <p className="text-slate-600">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FaqPage: React.FC = () => {
  const { t } = useTranslation();

  const crumbs = [
    { name: t('breadcrumbs.home'), path: '/' },
    { name: t('faq.title') },
  ];

  const faqs = [
    { q: 'faq.q1', a: 'faq.a1' },
    { q: 'faq.q2', a: 'faq.a2' },
    { q: 'faq.q3', a: 'faq.a3' },
    { q: 'faq.q4', a: 'faq.a4' },
    { q: 'faq.q5', a: 'faq.a5' },
  ];

  return (
    <div>
      <Breadcrumbs crumbs={crumbs} />
      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-6 text-center">{t('faq.title')}</h1>
        <div className="divide-y divide-slate-200">
          {faqs.map((faq, index) => (
            <FaqItem key={index} question={t(faq.q)} answer={t(faq.a)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqPage;
