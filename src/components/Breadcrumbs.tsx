import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

interface Crumb {
  name: string;
  path?: string;
}

interface BreadcrumbsProps {
  crumbs: Crumb[];
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ crumbs }) => {
  return (
    <nav className="flex mb-6" aria-label="Breadcrumb">
      <ol role="list" className="flex items-center space-x-2">
        {crumbs.map((crumb, index) => (
          <li key={index}>
            <div className="flex items-center">
              {index > 0 && (
                <ChevronRightIcon className="flex-shrink-0 h-5 w-5 text-slate-400" aria-hidden="true" />
              )}
              {crumb.path ? (
                <Link
                  to={crumb.path}
                  className={`ml-2 text-sm font-medium text-slate-500 hover:text-slate-700 ${index === 0 ? 'ml-0' : ''}`}
                >
                  {crumb.name}
                </Link>
              ) : (
                <span className={`ml-2 text-sm font-medium text-slate-700 ${index === 0 ? 'ml-0' : ''}`} aria-current="page">
                  {crumb.name}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
