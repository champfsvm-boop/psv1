import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

interface PaymentFormProps {
  onBack: () => void;
  onNext: (data: any) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ onBack, onNext }) => {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">{t('checkout.flow.payment.title')}</h2>
      <div className="space-y-6">
        <div>
          <label htmlFor="cardNumber" className="block text-sm font-medium text-slate-700">{t('checkout.flow.payment.cardNumber')}</label>
          <input type="text" id="cardNumber" {...register('cardNumber', { required: true, pattern: /^[0-9]{16}$/ })} placeholder="0000 0000 0000 0000" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.cardNumber && <p className="mt-2 text-sm text-red-600">{t('checkout.flow.errors.cardNumber')}</p>}
        </div>
        <div>
          <label htmlFor="cardName" className="block text-sm font-medium text-slate-700">{t('checkout.flow.payment.cardName')}</label>
          <input type="text" id="cardName" {...register('cardName', { required: true })} placeholder="A. Doe" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.cardName && <p className="mt-2 text-sm text-red-600">{t('checkout.flow.errors.required')}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-slate-700">{t('checkout.flow.payment.expiryDate')}</label>
            <input type="text" id="expiryDate" {...register('expiryDate', { required: true, pattern: /^(0[1-9]|1[0-2])\/\d{2}$/ })} placeholder="MM/YY" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
            {errors.expiryDate && <p className="mt-2 text-sm text-red-600">{t('checkout.flow.errors.expiryDate')}</p>}
          </div>
          <div>
            <label htmlFor="cvc" className="block text-sm font-medium text-slate-700">{t('checkout.flow.payment.cvc')}</label>
            <input type="text" id="cvc" {...register('cvc', { required: true, pattern: /^[0-9]{3,4}$/ })} placeholder="123" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
            {errors.cvc && <p className="mt-2 text-sm text-red-600">{t('checkout.flow.errors.cvc')}</p>}
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-between">
        <button type="button" onClick={onBack} className="w-auto bg-slate-100 border border-slate-300 rounded-md shadow-sm py-3 px-8 text-base font-medium text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500">
          {t('checkout.flow.back')}
        </button>
        <button type="submit" className="w-auto bg-sky-600 border border-transparent rounded-md shadow-sm py-3 px-8 text-base font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
          {t('checkout.flow.nextReview')}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;