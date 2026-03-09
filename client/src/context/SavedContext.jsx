import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { savedApi } from '../api';

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const { user } = useAuth();
  const [savedAdIds, setSavedAdIds] = useState(new Set());

  useEffect(() => {
    if (user) {
      savedApi.getAll().then((res) => {
        setSavedAdIds(new Set(res.data.map(ad => ad.id)));
      }).catch(err => console.error('Failed to load saved ads', err));
    } else {
      setSavedAdIds(new Set());
    }
  }, [user]);

  const toggleSave = async (adId) => {
    if (!user) return;
    try {
      if (savedAdIds.has(adId)) {
        await savedApi.unsave(adId);
        setSavedAdIds(prev => {
          const next = new Set(prev);
          next.delete(adId);
          return next;
        });
      } else {
        await savedApi.save(adId);
        setSavedAdIds(prev => {
          const next = new Set(prev);
          next.add(adId);
          return next;
        });
      }
    } catch (err) {
      console.error('Failed to toggle save attribute', err);
    }
  };

  return (
    <SavedContext.Provider value={{ savedAdIds, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
