import { useState, useEffect } from 'react';
import { savedApi } from '../api';
import AdCard from '../components/AdCard';

export default function Saved() {
  const [savedAds, setSavedAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    savedApi.getAll()
      .then(res => setSavedAds(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20 text-sm" style={{ color: '#00C896' }}>Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold" style={{ color: '#0f1f18' }}>Saved Ads</h1>
        <p className="text-gray-400 mt-2">Your collection of favorite ads.</p>
      </div>

      {savedAds.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl" style={{ border: '1px solid rgba(0,200,150,0.15)' }}>
          <p className="text-gray-400 text-lg mb-4">You haven't saved any ads yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {savedAds.map((ad) => (
            <AdCard key={ad.id} ad={ad} />
          ))}
        </div>
      )}
    </div>
  );
}
