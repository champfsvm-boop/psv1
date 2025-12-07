import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../../context/CartContext';
import { ShippingAddress } from '../../types';

interface OrderReviewStepProps {
  onBack: () => void;
  onPlaceOrder: () => void;
  shippingData: ShippingAddress | null;
  paymentData: any;
}

const OrderReviewStep: React.FC<OrderReviewStepProps> = ({ onBack, onPlaceOrder, shippingData, paymentData }) => {
  const { t } = useTranslation();
  const { cart } = useCart();
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Mask card number for display
  const maskedCardNumber = `**** **** **** ${paymentData?.cardNumber?.slice(-4)}`;

  return (
    <div>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">{t('checkout.flow.review.title')}</h2>
      <div className="space-y-8">
        {/* Shipping Details */}
        <div>
          <h3 className="font-medium text-slate-700">{t('checkout.flow.review.shippingTo')}</h3>
          <div className="text-sm text-slate-600 mt-2 p-4 bg-slate-50 rounded-md">
            <p className="font-semibold">{shippingData?.fullName}</p>
            <p>{shippingData?.address}</p>
            <p>{shippingData?.city}, {shippingData?.postalCode}</p>
          </div>
        </div>

        {/* Payment Details */}
        <div>
          <h3 className="font-medium text-slate-700">{t('checkout.flow.review.paymentMethod')}</h3>
          <div className="text-sm text-slate-600 mt-2 p-4 bg-slate-50 rounded-md">
            <p>{t('checkout.flow.review.creditCard')}</p>
            <p>{maskedCardNumber}</p>
          </div>
        </div>

        {/* Order Items */}
        <div>
          <h3 className="font-medium text-slate-700">{t('checkout.flow.review.orderSummary')}</h3>
          <ul role="list" className="divide-y divide-slate-200 mt-2 border-t border-b">
            {cart.map((item) => (
              <li key={item.id} className="flex py-4">
                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
                  <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover object-center" />
                </div>
                <div className="ml-4 flex flex-1 flex-col">
                  <div className="flex justify-between text-sm font-medium text-slate-900">
                    <h3>{item.name}</h3>
                    <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{t('checkout.flow.review.quantity', { count: item.quantity })}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Total */}
        <div className="flex justify-end">
           <p className="text-base font-medium text-slate-900">{t('cart.orderTotal')}: <span className="text-xl font-bold ml-2">${totalPrice.toFixed(2)}</span></p>
        </div>
      </div>
      <div className="mt-8 flex justify-between">
        <button type="button" onClick={onBack} className="w-auto bg-slate-100 border border-slate-300 rounded-md shadow-sm py-3 px-8 text-base font-medium text-slate-700 hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500">
          {t('checkout.flow.back')}
        </button>
        <button type="button" onClick={onPlaceOrder} className="w-auto bg-sky-600 border border-transparent rounded-md shadow-sm py-3 px-8 text-base font-medium text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500">
          {t('checkout.flow.placeOrder')}
        </button>
      </div>
    </div>
  );
};

export default OrderReviewStep;