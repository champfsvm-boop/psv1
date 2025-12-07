import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { User, Order } from '../../types';
import { getOrders } from '../../services/userService';
import { useAuthStore } from '../../infrastructure/storage/authStore';
import LoadingSpinner from '../../components/LoadingSpinner';
import OrderHistoryCard from '../../components/OrderHistoryCard';
import { UserCircleIcon, HeartIcon, CreditCardIcon, BookOpenIcon, HomeIcon } from '@heroicons/react/24/outline';
import AddressManagement from '../../components/profile/AddressManagement';
import MyReviews from '../../components/profile/MyReviews';

type ActiveTab = 'orders' | 'reviews' | 'addresses' | 'settings';

const ProfilePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('orders');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);
        const ordersData = await getOrders();
        setOrders(ordersData);
      } catch (error) {
        console.error('Failed to fetch profile data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const NavButton: React.FC<{tab: ActiveTab, icon: React.ReactNode, label: string}> = ({tab, icon, label}) => (
     <button
        onClick={() => setActiveTab(tab)}
        className={`flex items-center space-x-3 p-3 rounded-md text-left font-medium transition-colors w-full ${activeTab === tab ? 'bg-sky-100 text-sky-700' : 'text-slate-600 hover:bg-slate-100'}`}
      >
        {icon}
        <span>{label}</span>
      </button>
  );

  if (!isAuthenticated) {
    return null;
  }

  if (loading && activeTab === 'orders') {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <div className="text-center py-20">{t('profile.error')}</div>;
  }

  return (
    <div>
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">{t('profile.title')}</h1>
        <p className="text-slate-600 mt-2">{t('profile.greeting', { name: user.name })}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Navigation */}
        <aside className="md:col-span-1">
          <div className="bg-white p-4 rounded-lg shadow-md sticky top-24">
            <nav className="flex flex-col space-y-2">
              <NavButton tab="orders" icon={<CreditCardIcon className="h-6 w-6" />} label={t('profile.nav.orderHistory')} />
              <NavButton tab="reviews" icon={<BookOpenIcon className="h-6 w-6" />} label={t('profile.nav.myReviews')} />
              <NavButton tab="addresses" icon={<HomeIcon className="h-6 w-6" />} label={t('profile.nav.addressManagement')} />
              <button
                onClick={() => navigate('/wishlist')}
                className="flex items-center space-x-3 p-3 rounded-md text-left font-medium transition-colors text-slate-600 hover:bg-slate-100"
              >
                <HeartIcon className="h-6 w-6" />
                <span>{t('profile.nav.myWishlist')}</span>
              </button>
              <NavButton tab="settings" icon={<UserCircleIcon className="h-6 w-6" />} label={t('profile.nav.accountSettings')} />
            </nav>
          </div>
        </aside>

        {/* Content */}
        <main className="md:col-span-3">
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-800">{t('profile.orderHistoryTitle')}</h2>
              {loading ? <LoadingSpinner /> : orders.length > 0 ? (
                orders.map(order => <OrderHistoryCard key={order.id} order={order} />)
              ) : (
                <p className="text-slate-500">{t('profile.noOrders')}</p>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <MyReviews authorName={user.name} />
          )}
          
          {activeTab === 'addresses' && (
            <AddressManagement />
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-800">{t('profile.settingsTitle')}</h2>
              {/* Edit Profile Form */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">{t('profile.editProfile.title')}</h3>
                <form className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">{t('profile.editProfile.nameLabel')}</label>
                    <input type="text" name="name" id="name" defaultValue={user.name} disabled className="mt-1 block w-full rounded-md border-slate-300 bg-slate-100 shadow-sm sm:text-sm" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">{t('profile.editProfile.emailLabel')}</label>
                    <input type="email" name="email" id="email" defaultValue={user.email} disabled className="mt-1 block w-full rounded-md border-slate-300 bg-slate-100 shadow-sm sm:text-sm" />
                  </div>
                  <div className="text-right">
                    <button type="button" disabled className="px-4 py-2 bg-sky-600 text-white rounded-md opacity-50 cursor-not-allowed">{t('profile.editProfile.saveButton')}</button>
                  </div>
                </form>
              </div>
              {/* Change Password Form */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">{t('profile.changePassword.title')}</h3>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="current-password">{t('profile.changePassword.currentPasswordLabel')}</label>
                        <input type="password" id="current-password" disabled className="mt-1 block w-full rounded-md border-slate-300 bg-slate-100 shadow-sm sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="new-password">{t('profile.changePassword.newPasswordLabel')}</label>
                        <input type="password" id="new-password" disabled className="mt-1 block w-full rounded-md border-slate-300 bg-slate-100 shadow-sm sm:text-sm" />
                    </div>
                    <div className="text-right">
                        <button type="button" disabled className="px-4 py-2 bg-sky-600 text-white rounded-md opacity-50 cursor-not-allowed">{t('profile.changePassword.updateButton')}</button>
                    </div>
                </form>
              </div>
              <div className="text-center mt-6">
                <button onClick={handleLogout} className="font-medium text-red-600 hover:text-red-500">{t('profile.logoutButton')}</button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;