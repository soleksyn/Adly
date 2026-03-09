import { AD_TYPE_OPTIONS } from '../constants';

export default function FilterSidebar({ categories, filters, onChange }) {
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

  const inputBase = 'w-full px-3 py-2 rounded-[12px] text-sm focus:outline-none bg-white text-gray-700 transition-all border border-[var(--color-primary-border)] focus:border-[var(--color-primary)]';

  return (
    <aside className="w-64 shrink-0 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto hide-scrollbar pb-6">
      <div className="bg-white rounded-2xl p-5 space-y-5 border border-[var(--color-primary-border)]">

        {/* Section: Categories */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Categories</h3>
          <div className="space-y-1">
            <button
              onClick={() => onChange({ ...filters, categoryId: null, subCategoryId: null })}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${!filters.categoryId ? 'text-white bg-[var(--color-primary)]' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              All Categories
            </button>
            {categories.map((c) => {
              const active = String(filters.categoryId) === String(c.id);
              return (
                <div key={c.id}>
                  <button
                    onClick={() => handleCategoryClick(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${active ? 'text-white bg-[var(--color-primary)]' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    {c.name}
                    {c.subCategories?.length > 0 && (
                      <svg className={`h-3.5 w-3.5 transition-transform ${active ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                  {/* Subcategories (shown when parent is selected) */}
                  {active && subCategories.length > 0 && (
                    <div className="ml-3 mt-1 space-y-0.5 border-l-2 pl-3 border-[var(--color-primary-border)] border-opacity-80">
                      <button
                        onClick={() => onChange({ ...filters, subCategoryId: null })}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${!filters.subCategoryId ? 'font-bold text-[var(--color-primary-hover)]' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        All
                      </button>
                      {subCategories.map((sc) => {
                        const subActive = String(filters.subCategoryId) === String(sc.id);
                        return (
                          <button
                            key={sc.id}
                            onClick={() => handleSubCategoryClick(sc.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${subActive ? 'font-bold text-[var(--color-primary-hover)] bg-[var(--color-primary-light)]' : 'text-gray-500 hover:text-gray-700'}`}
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
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--color-primary-light)]" />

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
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${active ? 'text-white bg-[var(--color-primary)]' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[var(--color-primary-light)]" />

        {/* Section: Location */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Location</h3>
          <input
            type="text"
            value={filters.city || ''}
            onChange={(e) => onChange({ ...filters, city: e.target.value || null })}
            placeholder="City"
            className={inputBase}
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
              className={inputBase}
              min="0"
            />
            <input
              type="number"
              value={filters.maxPrice || ''}
              onChange={(e) => onChange({ ...filters, maxPrice: e.target.value ? Number(e.target.value) : null })}
              placeholder="$ Max"
              className={inputBase}
              min="0"
            />
          </div>
        </div>

        {/* Reset */}
        {hasAnyFilter && (
          <>
            <div className="border-t border-[var(--color-primary-light)]" />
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
