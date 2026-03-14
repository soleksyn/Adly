import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AD_TYPE_OPTIONS } from '../constants';
import { useAuth } from '../context/AuthContext';
import Badge from './ui/Badge';

export default function FilterSidebar({ categories, filters, onChange }) {
  const { user } = useAuth();
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(true);
  const selectedCategory = categories.find((c) => String(c.id) === String(filters.categoryId));
  const subCategories = selectedCategory?.subCategories || [];

  const hasAnyFilter = filters.categoryId || filters.type !== null || filters.city || filters.minPrice || filters.maxPrice || filters.subCategoryId;

  const reset = () => {
    onChange({ categoryId: null, type: null, search: null, city: null, minPrice: null, maxPrice: null, subCategoryId: null });
  };

  const handleCategoryClick = (catId) => {
    if (String(filters.categoryId) === String(catId)) {
      onChange({ ...filters, categoryId: null, subCategoryId: null });
    } else {
      onChange({ ...filters, categoryId: catId, subCategoryId: null });
    }
  };

  const handleSubCategoryClick = (subId) => {
    if (String(filters.subCategoryId) === String(subId)) {
      onChange({ ...filters, subCategoryId: null });
    } else {
      onChange({ ...filters, subCategoryId: subId });
    }
  };

  const inputBase = 'w-full px-3 py-2 rounded-[12px] text-sm focus:outline-none text-gray-700 transition-all border border-transparent focus:border-[var(--color-primary)]';

  return (
    <aside className="w-64 shrink-0 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto hide-scrollbar pb-6">
      <div className="bg-white rounded-2xl p-5 space-y-5 shadow-soft">

        {/* Section: BROWSE */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">BROWSE</h3>
          <div className="space-y-1">
            {/* My Listings */}
            {user ? (
              <Link
                to={`/profile/${user.userId}`}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-[var(--color-primary)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  My Listings
                </div>
                <Badge variant="primary" className="px-1.5 h-5 min-w-[20px] rounded-full text-[10px]">3</Badge>
              </Link>
            ) : (
              <Link
                to="/login"
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all cursor-pointer group"
              >
                <svg className="w-5 h-5 text-gray-400 group-hover:text-[var(--color-primary)] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Listings
              </Link>
            )}

            {/* All Listings (Dual Action) */}
            <div className={`flex items-stretch rounded-xl overflow-hidden transition-all ${!filters.categoryId ? 'text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}
                 style={!filters.categoryId ? { backgroundColor: '#00C896' } : {}}>
              <button
                onClick={() => onChange({ ...filters, categoryId: null, subCategoryId: null })}
                className="flex-1 flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer"
              >
                <svg className="w-5 h-5 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                All Listings
              </button>
              <div className="w-px my-2 bg-white/20" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCategoriesExpanded(!isCategoriesExpanded);
                }}
                className="px-2.5 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
                title={isCategoriesExpanded ? "Collapse categories" : "Expand categories"}
              >
                <svg className={`h-4 w-4 transition-transform duration-300 ${isCategoriesExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Render categories if expanded */}
            {isCategoriesExpanded && (
              <div className="pt-2 animate-in fade-in slide-in-from-top-1 duration-200">
                {categories.map((c) => {
                  const active = String(filters.categoryId) === String(c.id);
                  return (
                    <div key={c.id}>
                      <button
                        onClick={() => handleCategoryClick(c.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${active ? 'text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                        style={active ? { backgroundColor: '#00C896' } : {}}
                      >
                        <span className="truncate">{c.name}</span>
                        {c.subCategories?.length > 0 && (
                          <svg className={`h-3.5 w-3.5 transition-transform ${active ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        )}
                      </button>
                      {/* Subcategories */}
                      {active && subCategories.length > 0 && (
                        <div className="ml-3 mt-1 space-y-0.5 border-l-2 pl-3" style={{ borderColor: 'rgba(0,200,150,0.2)' }}>
                          <button
                            onClick={() => onChange({ ...filters, subCategoryId: null })}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${!filters.subCategoryId ? 'font-bold' : 'text-gray-500 hover:text-gray-700'}`}
                            style={!filters.subCategoryId ? { color: '#00A87A' } : {}}
                          >
                            All
                          </button>
                          {subCategories.map((sc) => {
                            const subActive = String(filters.subCategoryId) === String(sc.id);
                            return (
                              <button
                                key={sc.id}
                                onClick={() => handleSubCategoryClick(sc.id)}
                                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${subActive ? 'font-bold' : 'text-gray-500 hover:text-gray-700'}`}
                                style={subActive ? { color: '#00A87A', backgroundColor: 'rgba(0,200,150,0.08)' } : {}}
                              >
                                {sc.name}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-50" />

        {/* Section: Type */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Type</h3>
          <div className="space-y-1">
            {AD_TYPE_OPTIONS.map((t) => {
              const active = t.value === null ? filters.type === null : filters.type === t.value;
              return (
                <button
                  key={String(t.value)}
                  onClick={() => onChange({ ...filters, type: t.value })}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${active ? 'text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                  style={active ? { backgroundColor: '#00C896' } : {}}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-50" />

        {/* Section: Location */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Location</h3>
          <input
            type="text"
            value={filters.city || ''}
            onChange={(e) => onChange({ ...filters, city: e.target.value || null })}
            placeholder="City"
            className={`${inputBase} bg-gray-50 focus:bg-white`}
          />
        </div>

        {/* Section: Price Range */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Price Range</h3>
          <div className="space-y-2">
            <input
              type="number"
              value={filters.minPrice || ''}
              onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : null })}
              placeholder="$ Min"
              className={`${inputBase} bg-gray-50 focus:bg-white`}
              min="0"
            />
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
              placeholder="$ Max"
              className={`${inputBase} bg-gray-50 focus:bg-white`}
              min="0"
            />
          </div>
        </div>

        {/* Reset */}
        {hasAnyFilter && (
          <>
            <div className="h-px bg-gray-50" />
            <button
              onClick={reset}
              className="w-full py-2 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 transition-colors cursor-pointer"
            >
              ✕ Reset all filters
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
