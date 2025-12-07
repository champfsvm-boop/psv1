import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../infrastructure/storage/authStore';
import { useCart } from '../../context/CartContext';
import CheckoutStepper from '../../components/checkout/CheckoutStepper';
import ShippingForm from '../../components/checkout/ShippingForm';
import PaymentForm from '../../components/checkout/PaymentForm';
import OrderReviewStep from '../../components/checkout/OrderReviewStep';

type CheckoutStep = 'shipping' | 'payment' | 'review';

const CheckoutFlowPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { cart } = useCart();

  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [shippingData, setShippingData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);

  useEffect(() => {
    // Protect route: redirect if not logged in
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }
    // Protect route: redirect if cart is empty
    if (cart.length === 0) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, cart, navigate]);

  const handleShippingSubmit = (data: any) => {
    setShippingData(data);
    setStep('payment');
  };

  const handlePaymentSubmit = (data: any) => {
    setPaymentData(data);
    setStep('review');
  };
  
  const handlePlaceOrder = () => {
    console.log("Placing order with:", { shippingData, paymentData, cart });
    // In a real app, you would submit this to a backend.
    // The cart is cleared on the confirmation page.
    navigate('/order-confirmation');
  };

  const renderStep = () => {
    switch (step) {
      case 'shipping':
        return <ShippingForm onNext={handleShippingSubmit} />;
      case 'payment':
        return <PaymentForm onBack={() => setStep('shipping')} onNext={handlePaymentSubmit} />;
      case 'review':
        return <OrderReviewStep onBack={() => setStep('payment')} onPlaceOrder={handlePlaceOrder} shippingData={shippingData} paymentData={paymentData} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{t('checkout.flow.title')}</h1>
      <CheckoutStepper currentStep={step} />
      <div className="mt-8 bg-white p-6 sm:p-8 rounded-lg shadow-md">
        {renderStep()}
      </div>
    </div>
  );
};

export default CheckoutFlowPage;