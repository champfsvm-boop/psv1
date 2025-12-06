import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { UserIcon } from '@heroicons/react/24/outline';

const ProfileIcon: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Link
      to="/profile"
      className="p-2 text-slate-600 hover:text-sky-600 transition-colors duration-200"
      aria-label={t('header.profile')}
    >
      <UserIcon className="h-7 w-7" aria-hidden="true" />
    </Link>
  );
};

export default ProfileIcon;