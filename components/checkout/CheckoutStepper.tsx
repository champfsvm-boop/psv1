import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckIcon } from '@heroicons/react/24/solid';

type Step = 'shipping' | 'payment' | 'review';
interface CheckoutStepperProps {
  currentStep: Step;
}

const CheckoutStepper: React.FC<CheckoutStepperProps> = ({ currentStep }) => {
  const { t } = useTranslation();
  const steps: Step[] = ['shipping', 'payment', 'review'];
  const currentStepIndex = steps.indexOf(currentStep);

  const getStepStatus = (index: number) => {
    if (index < currentStepIndex) return 'complete';
    if (index === currentStepIndex) return 'current';
    return 'upcoming';
  };

  const stepLabels: Record<Step, string> = {
    shipping: t('checkout.flow.steps.shipping'),
    payment: t('checkout.flow.steps.payment'),
    review: t('checkout.flow.steps.review'),
  };

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(stepIdx);
          return (
            <li key={step} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''} flex-1`}>
              {status === 'complete' ? (
                <>
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-sky-600" />
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-sky-600">
                    <CheckIcon className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                </>
              ) : status === 'current' ? (
                <>
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-slate-200" />
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-sky-600 bg-white" aria-current="step">
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-600" aria-hidden="true" />
                  </div>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-slate-200" />
                  </div>
                  <div className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-300 bg-white" />
                </>
              )}
               <p className="absolute -bottom-6 text-sm font-medium text-slate-700 w-max" style={{ transform: 'translateX(-50%)', left: '1.25rem' }}>
                {stepLabels[step]}
              </p>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default CheckoutStepper;