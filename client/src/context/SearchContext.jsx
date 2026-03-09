import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(searchTerm || null);
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [searchTerm]);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setDebouncedSearch(null);
  }, []);

  return (
    <SearchContext.Provider value={{ searchTerm, setSearchTerm, debouncedSearch, clearSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
}
