import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSaved } from '../context/SavedContext';

import Badge from './ui/Badge';
import { AD_TYPE_LABELS, AD_TYPES } from '../constants';

export default function AdCard({ ad }) {
  const { user } = useAuth();
  const { savedAdIds, toggleSave } = useSaved();
  const isSaved = savedAdIds?.has(ad.id);
  const isCommercial = ad.type === AD_TYPES.COMMERCIAL || ad.type === 'Commercial';

  const handleSaveToggle = (e) => {
    e.preventDefault();
    toggleSave(ad.id);
  };

  return (
    <Link
      to={`/ads/${ad.id}`}
      className="block bg-white rounded-2xl transition-all hover:shadow-md hover:-translate-y-0.5 overflow-hidden flex flex-col h-full group p-5 relative border border-[var(--color-primary-border)]"
    >
      <div className="flex flex-col h-full">
        {/* Title row: title + type badge + heart */}
        <div className="flex items-start justify-between mb-3 gap-2">
          <h3 className="text-lg font-semibold line-clamp-2 flex-1 text-[var(--color-dark)]">{ad.title}</h3>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Type badge — moved to top-right */}
            <Badge variant={isCommercial ? 'commercial' : 'primary'}>
              {AD_TYPE_LABELS[ad.type] || ad.typeName}
            </Badge>

            {/* Heart button */}
            {user && user.userId !== ad.userId && (
              <button
                onClick={handleSaveToggle}
                className={`p-2 rounded-full transition-colors cursor-pointer ${isSaved ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-gray-50 text-gray-400 hover:bg-gray-200'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth={isSaved ? 0 : 2}>
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Price */}
        {isCommercial && ad.price != null && (
          <div className="mb-3">
            <span className="text-base font-bold text-gray-800">${ad.price.toLocaleString()}</span>
          </div>
        )}

        {/* Description */}
        <p className="text-gray-500 text-sm line-clamp-3 mb-5 leading-relaxed flex-1">{ad.description}</p>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-4 border-t border-[var(--color-primary-light)]">
          <span className="font-medium px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            {ad.categoryName}{ad.subCategoryName && ` · ${ad.subCategoryName}`}
          </span>

          <div className="flex items-center gap-2">
            {/* City */}
            {ad.city && (
              <span className="flex items-center gap-0.5 text-gray-400">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {ad.city}
              </span>
            )}
            <span>{new Date(ad.createdAt).toLocaleDateString('en-US')}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
