import { createContext, useContext, useState, useEffect } from 'react';
import { categoriesApi } from '../api';

const CategoryContext = createContext();

export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState([]);
  const [loadingCategory, setLoadingCategory] = useState(true);

  useEffect(() => {
    categoriesApi.getAll()
      .then((res) => setCategories(res.data))
      .catch(err => console.error('Failed to load categories', err))
      .finally(() => setLoadingCategory(false));
  }, []);

  return (
    <CategoryContext.Provider value={{ categories, loadingCategory }}>
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategories() {
  const context = useContext(CategoryContext);
  if (!context) throw new Error('useCategories must be used within CategoryProvider');
  return context;
}
