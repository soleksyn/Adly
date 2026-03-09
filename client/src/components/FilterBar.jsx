import { useState, useEffect, useRef } from 'react';
import { AD_TYPE_OPTIONS } from '../constants';

export default function FilterBar({ categories, filters, onChange }) {
  const [search, setSearch] = useState(filters.search || '');
  const [showMore, setShowMore] = useState(false);
  const debounceRef = useRef(null);

  // Debounced search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onChange((prev) => ({ ...prev, search: search || null }));
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [search]); // eslint-disable-line

  const hasSecondaryFilters = filters.city || filters.minPrice || filters.maxPrice;
  const hasAnyFilter = filters.categoryId || filters.type !== null || filters.search || filters.city || filters.minPrice || filters.maxPrice || filters.subCategoryId;

  // Find the selected top-level category and its subcategories
  const selectedCategory = categories.find((c) => String(c.id) === String(filters.categoryId));
  const subCategories = selectedCategory?.subCategories || [];

  const reset = () => {
    setSearch('');
    onChange({ categoryId: null, type: null, search: null, city: null, minPrice: null, maxPrice: null, subCategoryId: null });
    setShowMore(false);
  };

  const handleCategoryClick = (catId) => {
    if (String(filters.categoryId) === String(catId)) {
      // Deselect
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

  const inputBase = 'px-3 py-2 rounded-[14px] text-sm focus:outline-none bg-white text-gray-700 transition-all border border-[var(--color-primary-border)] focus:border-[var(--color-primary)]';

  return (
    <div className="bg-white rounded-2xl mb-6 overflow-hidden border border-[var(--color-primary-border)]">
      {/* Search bar */}
      <div className="p-4 pb-3">
        <div className="relative">
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-[14px] text-sm focus:outline-none bg-white text-gray-700 transition-all border border-[var(--color-primary-border)] focus:border-[var(--color-primary)]"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category pills */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar snap-x">
          <button
            onClick={() => onChange({ ...filters, categoryId: null, subCategoryId: null })}
            className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all snap-start cursor-pointer whitespace-nowrap border ${!filters.categoryId ? 'text-white bg-[var(--color-primary)] border-[var(--color-primary)]' : 'bg-white text-gray-500 hover:text-gray-700 border-[var(--color-primary-border)]'}`}
          >
            All Categories
          </button>
          {categories.map((c) => {
            const active = String(filters.categoryId) === String(c.id);
            return (
              <button
                key={c.id}
                onClick={() => handleCategoryClick(c.id)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all snap-start cursor-pointer whitespace-nowrap border ${active ? 'text-white bg-[var(--color-primary)] border-[var(--color-primary)]' : 'bg-white text-gray-500 hover:text-gray-700 border-[var(--color-primary-border)]'}`}
              >
                {c.name}
                {c.subCategories?.length > 0 && (
                  <span className="ml-1 opacity-60 text-[10px]">▾</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subcategory pills (shown only when a parent category with subs is selected) */}
      {subCategories.length > 0 && (
        <div className="px-4 pb-3">
          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar snap-x">
            <button
              onClick={() => onChange({ ...filters, subCategoryId: null })}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all snap-start cursor-pointer whitespace-nowrap border ${!filters.subCategoryId ? 'text-white bg-[var(--color-primary-hover)] border-[var(--color-primary-hover)]' : 'bg-white text-gray-500 hover:text-gray-700 border-[var(--color-primary-border)]'}`}
            >
              All {selectedCategory?.name}
            </button>
            {subCategories.map((sc) => {
              const active = String(filters.subCategoryId) === String(sc.id);
              return (
                <button
                  key={sc.id}
                  onClick={() => handleSubCategoryClick(sc.id)}
                  className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all snap-start cursor-pointer whitespace-nowrap border ${active ? 'text-white bg-[var(--color-primary-hover)] border-[var(--color-primary-hover)]' : 'bg-white text-gray-500 hover:text-gray-700 border-[var(--color-primary-border)]'}`}
                >
                  {sc.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Type toggle + More filters row */}
      <div className="px-4 pb-4 flex flex-wrap items-center gap-3">
        <div className="flex rounded-[14px] overflow-hidden border border-[var(--color-primary-border)]">
          {AD_TYPE_OPTIONS.map((t) => {
            const active = t.value === null ? filters.type === null : filters.type === t.value;
            return (
              <button
                key={String(t.value)}
                onClick={() => onChange({ ...filters, type: t.value })}
                className={`px-4 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${active ? 'text-white bg-[var(--color-primary)]' : 'bg-white text-gray-500 hover:text-gray-700'}`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setShowMore((v) => !v)}
          className={`px-3 py-1.5 rounded-[14px] text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 border ${showMore || hasSecondaryFilters ? 'text-white bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary)]' : 'text-gray-500 bg-white hover:text-gray-700 border-[var(--color-primary-border)]'}`}
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
          </svg>
          More filters {hasSecondaryFilters && '●'}
        </button>

        {hasAnyFilter && (
          <button onClick={reset} className="px-3 py-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors cursor-pointer flex items-center gap-1">
            ✕ Reset all
          </button>
        )}
      </div>

      {/* More filters panel */}
      {showMore && (
        <div className="px-4 pb-4 flex flex-wrap gap-3 items-center border-t border-[var(--color-primary-light)]">
          <div className="pt-3 flex flex-wrap gap-3 items-center w-full">
            <input
              type="text"
              value={filters.city || ''}
              onChange={(e) => onChange({ ...filters, city: e.target.value || null })}
              placeholder="City"
              className={`${inputBase} w-32`}
            />
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                value={filters.minPrice || ''}
                onChange={(e) => onChange({ ...filters, minPrice: e.target.value ? Number(e.target.value) : null })}
                placeholder="$ Min"
                className={`${inputBase} w-24`}
                min="0"
              />
              <span className="text-gray-300 text-sm">—</span>
              <input
                type="number"
                value={filters.maxPrice || ''}
                onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
                placeholder="$ Max"
                className={`${inputBase} w-24`}
                min="0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
