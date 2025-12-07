import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ShippingAddress } from '../../types';

interface AddressState {
  addresses: ShippingAddress[];
  addAddress: (address: Omit<ShippingAddress, 'id' | 'isDefault'>) => void;
  updateAddress: (address: ShippingAddress) => void;
  deleteAddress: (id: string) => void;
  setDefault: (id: string) => void;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set, get) => ({
      addresses: [],
      addAddress: (newAddressData) => {
        const { addresses } = get();
        const newAddress: ShippingAddress = {
          ...newAddressData,
          id: `addr-${Date.now()}`,
          isDefault: addresses.length === 0, // Make first address the default
        };
        set({ addresses: [...addresses, newAddress] });
      },
      updateAddress: (updatedAddress) => {
        set((state) => ({
          addresses: state.addresses.map((addr) =>
            addr.id === updatedAddress.id ? updatedAddress : addr
          ),
        }));
      },
      deleteAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.filter((addr) => addr.id !== id),
        }));
      },
      setDefault: (id) => {
        set((state) => ({
          addresses: state.addresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
        }));
      },
    }),
    {
      name: 'address-storage',
    }
  )
);