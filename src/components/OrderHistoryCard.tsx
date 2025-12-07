import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Order } from '../types';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface OrderHistoryCardProps {
  order: Order;
}

const OrderHistoryCard: React.FC<OrderHistoryCardProps> = ({ order }) => {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusClasses = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800';
      case 'Processing':
        return 'bg-amber-100 text-amber-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 border-b border-slate-200 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex justify-between items-center">
          <div className="flex-1">
            <p className="font-bold text-slate-800">{t('profile.orderCard.orderId', { id: order.id })}</p>
            <p className="text-sm text-slate-500">{t('profile.orderCard.date', { date: new Date(order.date).toLocaleDateString() })}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getStatusClasses(order.status)}`}>
              {t(`profile.orderCard.statuses.${order.status.toLowerCase()}`)}
            </span>
            <span className="font-bold text-slate-900">${order.total.toFixed(2)}</span>
            <ChevronDownIcon className={`h-5 w-5 text-slate-500 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 bg-slate-50">
          <h4 className="font-semibold text-slate-700 mb-3">{t('profile.orderCard.itemsInOrder')}</h4>
          <ul className="space-y-3">
            {order.items.map(item => (
              <li key={item.id} className="flex items-center space-x-4">
                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {t('profile.orderCard.itemDetails', { quantity: item.quantity, price: item.price.toFixed(2) })}
                  </p>
                </div>
                <p className="font-medium text-slate-900">${(item.quantity * item.price).toFixed(2)}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default OrderHistoryCard;