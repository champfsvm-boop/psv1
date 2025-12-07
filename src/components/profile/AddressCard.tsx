import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShippingAddress } from '../../types';
import { useAddressStore } from '../../infrastructure/storage/addressStore';

interface AddressCardProps {
  address: ShippingAddress;
  onEdit: (address: ShippingAddress) => void;
}

const AddressCard: React.FC<AddressCardProps> = ({ address, onEdit }) => {
  const { t } = useTranslation();
  const { deleteAddress, setDefault } = useAddressStore();

  const handleDelete = () => {
    if (window.confirm(t('profile.address.deleteConfirm'))) {
      deleteAddress(address.id);
    }
  };

  return (
    <div className={`bg-white p-5 rounded-lg shadow-md border-2 ${address.isDefault ? 'border-sky-500' : 'border-transparent'}`}>
      {address.isDefault && (
        <div className="text-xs font-bold text-sky-600 mb-2">{t('profile.address.default')}</div>
      )}
      <div className="text-slate-800 font-semibold">{address.fullName}</div>
      <div className="text-slate-600 text-sm mt-1">
        <p>{address.address}</p>
        <p>{address.city}, {address.postalCode}</p>
      </div>
      <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-slate-200">
        <button onClick={() => onEdit(address)} className="text-sm font-medium text-sky-600 hover:text-sky-800">
          {t('profile.address.edit')}
        </button>
        <button onClick={handleDelete} className="text-sm font-medium text-red-600 hover:text-red-800">
          {t('profile.address.delete')}
        </button>
        {!address.isDefault && (
          <button onClick={() => setDefault(address.id)} className="text-sm font-medium text-slate-600 hover:text-slate-800 ml-auto">
            {t('profile.address.setDefault')}
          </button>
        )}
      </div>
    </div>
  );
};

export default AddressCard;