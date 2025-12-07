import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useAddressStore } from '../../infrastructure/storage/addressStore';
import { ShippingAddress } from '../../types';
import AddressForm from '../profile/AddressForm';
import { PlusIcon } from '@heroicons/react/24/solid';

interface ShippingFormProps {
  onNext: (data: ShippingAddress) => void;
}

const ShippingForm: React.FC<ShippingFormProps> = ({ onNext }) => {
  const { t } = useTranslation();
  const { addresses, addAddress } = useAddressStore();
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [showNewAddressForm, setShowNewAddressForm] = useState(false);

  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddress = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddress.id);
    } else {
        setShowNewAddressForm(true);
    }
  }, [addresses]);
  
  const handleNext = () => {
    const selectedAddress = addresses.find(a => a.id === selectedAddressId);
    if(selectedAddress) {
        onNext(selectedAddress);
    }
  };

  const handleSaveNewAddress = (data: Omit<ShippingAddress, 'id' | 'isDefault'>) => {
    addAddress(data);
    setShowNewAddressForm(false);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">{t('checkout.flow.shipping.title')}</h2>
      
      {addresses.length > 0 && !showNewAddressForm && (
        <div className="space-y-4 mb-6">
            <h3 className="text-md font-medium text-slate-700">{t('checkout.flow.shipping.selectAddress')}</h3>
            {addresses.map(address => (
                <div key={address.id} onClick={() => setSelectedAddressId(address.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${selectedAddressId === address.id ? 'border-sky-500 bg-sky-50' : 'border-slate-200 hover:border-slate-400'}`}
                >
                    <p className="font-semibold">{address.fullName}</p>
                    <p className="text-sm text-slate-600">{address.address}, {address.city}, {address.postalCode}</p>
                    {address.isDefault && <span className="text-xs text-sky-600 font-bold mt-1 inline-block">{t('profile.address.default')}</span>}
                </div>
            ))}
             <button onClick={() => setShowNewAddressForm(true)} className="flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-800 mt-4">
                <PlusIcon className="h-5 w-5" />
                <span>{t('profile.address.addNew')}</span>
            </button>
        </div>
      )}

      {showNewAddressForm && (
         <div className="mb-6">
            <h3 className="text-md font-medium text-slate-700 mb-4">{t('checkout.flow.shipping.newAddressTitle')}</h3>
            <AddressForm 
                onSubmit={handleSaveNewAddress}
                onCancel={() => addresses.length > 0 && setShowNewAddressForm(false)}
            />
         </div>
      )}

      {!showNewAddressForm && (
        <div className="mt-8 text-right">
            <button
            onClick={handleNext}
            disabled={!selectedAddressId}
            className="w-full sm:w-auto bg-sky-600 border border-transparent rounded-md shadow-sm py-3 px-8 text-base font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {t('checkout.flow.nextPayment')}
            </button>
        </div>
      )}
    </div>
  );
};

export default ShippingForm;