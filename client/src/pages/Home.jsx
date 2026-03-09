import { useState, useEffect, useMemo } from 'react';
import { adsApi } from '../api';
import AdCard from '../components/AdCard';
import FilterSidebar from '../components/FilterSidebar';
import { useSearch } from '../context/SearchContext';
import { useCategories } from '../context/CategoryContext';

const SORT_OPTIONS = [
  { label: 'Newest first', value: 'newest' },
  { label: 'A → Z', value: 'az' },
  { label: 'Z → A', value: 'za' },
  { label: 'Price: Low → High', value: 'price_asc' },
  { label: 'Price: High → Low', value: 'price_desc' },
];

export default function Home() {
  const [ads, setAds] = useState([]);
  const { categories, loadingCategory } = useCategories();
  const [filters, setFilters] = useState({ categoryId: null, type: null, search: null, city: null, minPrice: null, maxPrice: null, subCategoryId: null });
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const { debouncedSearch } = useSearch();

  // Sync search from Navbar into filters
  useEffect(() => {
    setFilters((prev) => ({ ...prev, search: debouncedSearch }));
  }, [debouncedSearch]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    const params = {};
    if (filters.categoryId) params.categoryId = filters.categoryId;
    if (filters.type !== null && filters.type !== undefined) params.type = filters.type;
    if (filters.search) params.search = filters.search;
    if (filters.city) params.city = filters.city;
    if (filters.minPrice != null) params.minPrice = filters.minPrice;
    if (filters.maxPrice != null) params.maxPrice = filters.maxPrice;
    if (filters.subCategoryId) params.subCategoryId = filters.subCategoryId;
    
    adsApi.getAll(params, { signal: controller.signal })
      .then((res) => setAds(res.data))
      .catch((err) => {
        if (err.name !== 'CanceledError') {
          console.error('Failed to load ads', err);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [filters]);

  // Client-side sorting
  const sortedAds = useMemo(() => {
    const sorted = [...ads];
    switch (sortBy) {
      case 'az':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'za':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'price_asc':
        sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case 'price_desc':
        sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }
    return sorted;
  }, [ads, sortBy]);

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-6">
      <div className="flex gap-6">
        {/* Left sidebar */}
        <FilterSidebar categories={categories} filters={filters} onChange={setFilters} />

        {/* Main content */}
        <main className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-dark)]">All Ads</h1>
              <p className="text-gray-400 text-sm mt-0.5">Find what you are looking for, or post your own ad</p>
            </div>

            {/* Sort dropdown */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 rounded-xl text-sm font-medium text-gray-600 bg-white cursor-pointer focus:outline-none transition-all hover:bg-gray-50 border border-[var(--color-primary-border)]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {loading || loadingCategory ? (
            <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>
          ) : sortedAds.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-base">No ads found</p>
              <p className="text-gray-300 text-sm mt-1">Try adjusting your filters or be the first to create one!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {sortedAds.map((ad) => <AdCard key={ad.id} ad={ad} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
