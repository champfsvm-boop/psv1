import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAddressStore } from '../../infrastructure/storage/addressStore';
import { ShippingAddress } from '../../types';
import AddressCard from './AddressCard';
import AddressForm from './AddressForm';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/solid';

const AddressManagement: React.FC = () => {
  const { t } = useTranslation();
  const { addresses, addAddress, updateAddress } = useAddressStore();
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<ShippingAddress | null>(null);

  const handleEdit = (address: ShippingAddress) => {
    setEditingAddress(address);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingAddress(null);
  };

  const handleSave = (data: Omit<ShippingAddress, 'id' | 'isDefault'>) => {
    if (editingAddress) {
      updateAddress({ ...editingAddress, ...data });
    } else {
      addAddress(data);
    }
    handleCancel();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">{t('profile.address.title')}</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-sky-600 text-white rounded-md hover:bg-sky-700"
          >
            <PlusIcon className="h-5 w-5" />
            <span>{t('profile.address.addNew')}</span>
          </button>
        )}
      </div>

      {showForm ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
           <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg font-semibold">{editingAddress ? t('profile.address.editTitle') : t('profile.address.addTitle')}</h3>
             <button onClick={handleCancel} className="p-1 rounded-full hover:bg-slate-200">
                <XMarkIcon className="h-6 w-6 text-slate-600" />
             </button>
           </div>
          <AddressForm
            onSubmit={handleSave}
            onCancel={handleCancel}
            defaultValues={editingAddress || undefined}
          />
        </div>
      ) : (
        <>
          {addresses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((address) => (
                <AddressCard key={address.id} address={address} onEdit={handleEdit} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-white rounded-lg shadow-md">
              <p className="text-slate-500">{t('profile.address.noAddresses')}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AddressManagement;