import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { adsApi } from '../api';
import { useAuth } from '../context/AuthContext';
import AdCard from '../components/AdCard';
import Badge from '../components/ui/Badge';
import { AD_TYPE_LABELS, AD_TYPES } from '../constants';

export default function AdDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [ad, setAd] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    adsApi.getById(id)
      .then((res) => {
        setAd(res.data);
        return adsApi.getSimilar(id);
      })
      .then((res) => setSimilar(res.data))
      .catch(() => {
        setError('Failed to load ad');
        setAd(null);
        setSimilar([]);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this ad?')) return;
    await adsApi.remove(id);
    navigate('/ads');
  };

  if (loading) return <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>;
  if (error) return <div className="text-center py-20 text-gray-400">{error}</div>;
  if (!ad) return <div className="text-center py-20 text-gray-400">Ad not found</div>;

  const isCommercial = ad.type === AD_TYPES.COMMERCIAL || ad.type === 'Commercial';
  const isOwner = user && user.userId === ad.userId;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <Link to="/ads" className="inline-flex items-center gap-1.5 text-sm font-medium mb-6 transition-opacity hover:opacity-70 text-[var(--color-primary)]">
        ← Back to Ads
      </Link>

      <div className="bg-white rounded-2xl p-8 mb-6 relative border border-[var(--color-primary-border)]">


        <div className="flex items-start justify-between gap-4 mb-4">
          <h1 className="text-2xl font-bold leading-snug text-[var(--color-dark)]">{ad.title}</h1>
          <div className="flex flex-col items-end gap-1.5 pt-1">
            <Badge variant={isCommercial ? 'commercial' : 'primary'}>
              {AD_TYPE_LABELS[ad.type] || ad.typeName}
            </Badge>
            {isCommercial && ad.price != null && (
              <span className="text-xl font-bold text-gray-800">${ad.price.toLocaleString()}</span>
            )}
          </div>
        </div>


        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-gray-400">
          <span className="font-medium px-3 py-1 rounded-full text-xs bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            {ad.categoryName}{ad.subCategoryName && ` · ${ad.subCategoryName}`}
          </span>
          {ad.city && (
            <>
              <span>·</span>
              <span>📍 {ad.city}</span>
            </>
          )}
          <span>·</span>
          <span>{new Date(ad.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>


        <p className="text-gray-600 whitespace-pre-wrap leading-relaxed mb-8">{ad.description}</p>


        <div className="pt-5 flex items-center justify-between border-t border-[var(--color-primary-light)]">
          <span className="text-sm text-gray-400">
            Posted by{' '}
            <Link to={`/profile/${ad.userId}`} className="font-medium hover:opacity-70 transition-opacity text-[var(--color-primary)]">
              {ad.userName}
            </Link>
          </span>
          {isOwner && (
            <div className="flex gap-2">
              <Link to={`/ads/${id}/edit`}
                className="text-xs px-4 py-2 rounded-[14px] font-medium border transition-colors border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]">
                Edit
              </Link>
              <button onClick={handleDelete}
                className="text-xs px-4 py-2 rounded-[14px] font-medium bg-red-50 text-red-400 hover:bg-red-100 transition-colors cursor-pointer">
                Delete
              </button>
            </div>
          )}
        </div>
      </div>


      {similar.length > 0 && (
        <div>
          <h2 className="text-base font-semibold mb-4 text-[var(--color-dark)]">Similar Ads</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {similar.map((s) => <AdCard key={s.id} ad={s} />)}
          </div>
        </div>
      )}
    </div>
  );
}
