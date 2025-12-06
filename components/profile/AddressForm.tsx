import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { ShippingAddress } from '../../types';

type FormValues = Omit<ShippingAddress, 'id' | 'isDefault'>;

interface AddressFormProps {
  onSubmit: SubmitHandler<FormValues>;
  onCancel: () => void;
  defaultValues?: FormValues;
}

const AddressForm: React.FC<AddressFormProps> = ({ onSubmit, onCancel, defaultValues }) => {
  const { t } = useTranslation();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    defaultValues: defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">{t('checkout.flow.shipping.fullName')}</label>
          <input type="text" id="fullName" {...register('fullName', { required: t('checkout.flow.errors.required') })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.fullName && <p className="mt-2 text-sm text-red-600">{errors.fullName.message}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="address" className="block text-sm font-medium text-slate-700">{t('checkout.flow.shipping.address')}</label>
          <input type="text" id="address" {...register('address', { required: t('checkout.flow.errors.required') })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.address && <p className="mt-2 text-sm text-red-600">{errors.address.message}</p>}
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-slate-700">{t('checkout.flow.shipping.city')}</label>
          <input type="text" id="city" {...register('city', { required: t('checkout.flow.errors.required') })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.city && <p className="mt-2 text-sm text-red-600">{errors.city.message}</p>}
        </div>
        <div>
          <label htmlFor="postalCode" className="block text-sm font-medium text-slate-700">{t('checkout.flow.shipping.postalCode')}</label>
          <input type="text" id="postalCode" {...register('postalCode', { required: t('checkout.flow.errors.required') })} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm" />
          {errors.postalCode && <p className="mt-2 text-sm text-red-600">{errors.postalCode.message}</p>}
        </div>
      </div>
      <div className="mt-8 flex justify-end space-x-3">
        <button type="button" onClick={onCancel} className="bg-slate-100 border border-slate-300 rounded-md shadow-sm py-2 px-4 text-sm font-medium text-slate-700 hover:bg-slate-200">
          {t('profile.address.cancel')}
        </button>
        <button type="submit" disabled={isSubmitting} className="bg-sky-600 border border-transparent rounded-md shadow-sm py-2 px-4 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50">
          {t('profile.address.save')}
        </button>
      </div>
    </form>
  );
};

export default AddressForm;