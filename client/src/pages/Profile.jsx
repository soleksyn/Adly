import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { profileApi, adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import AdCard from '../components/AdCard';
import { AD_STATUS_STYLES } from '../constants';

export default function Profile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    profileApi.getById(id).then((res) => setProfile(res.data)).finally(() => setLoading(false));
  }, [id]);

  const toggleStatus = async (ad) => {
    const newStatus = ad.status === 0 ? 1 : 0; // Active <-> Paused
    await adsApi.update(ad.id, {
      title: ad.title,
      description: ad.description,
      type: ad.type,
      price: ad.price,
      city: ad.city,
      categoryId: ad.categoryId,
      status: newStatus,
    });
    setProfile((p) => ({
      ...p,
      ads: p.ads.map((a) => a.id === ad.id ? { ...a, status: newStatus } : a),
    }));
  };

  const handleDelete = async (adId) => {
    if (!window.confirm('Delete this ad?')) return
    await adsApi.remove(adId);
    setProfile((p) => ({ ...p, ads: p.ads.filter((a) => a.id !== adId) }));
  };

  if (loading) return <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>;
  if (!profile) return <div className="text-center py-20 text-gray-400">User not found</div>;

  const isOwner = user && user.userId === Number(id);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl p-7 mb-7 flex items-center gap-5 border border-[var(--color-primary-border)]">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white shrink-0 bg-[var(--color-primary)]">
          {profile.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold text-[var(--color-dark)]">{profile.name}</h1>
          <p className="text-sm text-gray-400">{profile.email}</p>
          <p className="text-xs text-gray-300 mt-1">
            On Adly since {new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>


      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[var(--color-dark)]">
          Ads <span className="text-sm font-normal text-gray-400 ml-1">({profile.ads.length})</span>
        </h2>
        {isOwner && (
          <Link to="/ads/create"
            className="text-sm px-4 py-2 rounded-[14px] font-medium text-white shadow-sm transition-opacity hover:opacity-90 bg-[var(--color-primary)]">
            + New Ad
          </Link>
        )}
      </div>

      {profile.ads.length === 0 ? (
        <div className="text-center py-12 text-gray-300 text-sm">No ads posted yet</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.ads.map((ad) => {
            const st = AD_STATUS_STYLES[ad.status] ?? AD_STATUS_STYLES[0];
            return (
              <div key={ad.id} className="flex flex-col gap-3 h-full">
                <div className="flex-1">
                  <AdCard ad={ad} />
                </div>
                {isOwner && (
                  <div className="flex justify-between items-center px-2">
                    <div className="flex gap-2 items-center">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${st.classes}`}>
                        {st.label}
                      </span>
                      {ad.status !== 2 && (
                        <button onClick={() => toggleStatus(ad)}
                          className="text-xs font-medium px-2.5 py-1 rounded-full bg-white border cursor-pointer transition-colors hover:opacity-70 border-[var(--color-primary-border)] text-[var(--color-primary-hover)] shadow-sm"
                          title={ad.status === 0 ? 'Pause' : 'Activate'}>
                          {ad.status === 0 ? '⏸' : '▶'}
                        </button>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/ads/${ad.id}/edit`}
                        className="text-xs px-3 py-1 rounded-full bg-white border shadow-sm font-medium transition-colors hover:opacity-70 border-[var(--color-primary-border)] text-[var(--color-primary-hover)]">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(ad.id)}
                        className="text-xs px-3 py-1 rounded-full bg-red-50 shadow-sm border border-red-100 font-medium text-red-400 cursor-pointer hover:bg-red-100 transition-colors">
                        Delete ✕
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
