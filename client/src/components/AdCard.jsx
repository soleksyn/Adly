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
      className="block bg-white rounded-2xl transition-all shadow-soft hover:shadow-soft-hover hover:-translate-y-1 overflow-hidden flex flex-col h-full group p-5 relative"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-start justify-between mb-3 gap-2">
          <h3 className="text-lg font-semibold line-clamp-2 flex-1 text-[var(--color-dark)]">{ad.title}</h3>

          <div className="flex items-center gap-1.5 shrink-0">
            <Badge variant={isCommercial ? 'commercial' : 'primary'}>
              {AD_TYPE_LABELS[ad.type] || ad.typeName}
            </Badge>

            {user && user.userId !== ad.userId && (
              <button
                onClick={handleSaveToggle}
                className={`p-2 rounded-full transition-colors cursor-pointer ${isSaved ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-gray-50 text-gray-400 hover:bg-gray-200'}`}
              >
                <span className="text-lg leading-none">{isSaved ? '❤️' : '🤍'}</span>
              </button>
            )}
          </div>
        </div>

        {isCommercial && ad.price != null && (
          <div className="mb-3">
            <span className="text-base font-bold text-gray-800">${ad.price.toLocaleString()}</span>
          </div>
        )}

        <p className="text-gray-500 text-sm line-clamp-3 mb-5 leading-relaxed flex-1">{ad.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-400 mt-auto pt-4 border-t border-[var(--color-primary-light)]">
          <span className="font-medium px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            {ad.categoryName}{ad.subCategoryName && ` · ${ad.subCategoryName}`}
          </span>

          <div className="flex items-center gap-2">
            {ad.city && (
              <span className="flex items-center gap-1 text-gray-400">
                📍 {ad.city}
              </span>
            )}
            <span>{new Date(ad.createdAt).toLocaleDateString('en-US')}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
