import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { searchTerm, setSearchTerm, clearSearch } = useSearch();
  const location = useLocation();
  const isHome = location.pathname === '/ads';

  return (
    <nav className="sticky top-0 z-50 bg-white transition-all shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6 py-3 flex items-center gap-4">

        <Link to={user ? '/ads' : '/'} className="hover:opacity-80 transition-opacity shrink-0">
          <Logo />
        </Link>

        {isHome && (
          <div className="flex-1 max-w-xl mx-auto relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none opacity-70">🔍</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search ads..."
              className="w-full pl-10 pr-9 py-2 rounded-full text-sm focus:outline-none bg-gray-50 text-gray-700 transition-all focus:bg-white border border-[var(--color-primary-border)]"
            />
            {searchTerm && (
              <button onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
                <span className="text-sm opacity-70">✖️</span>
              </button>
            )}
          </div>
        )}

        {!isHome && <div className="flex-1" />}

        <div className="flex items-center gap-3 shrink-0">
          {user ? (
            <>
              <Link
                to="/saved"
                className="text-gray-500 font-medium hover:text-[var(--color-primary)] transition-colors flex items-center gap-1 mx-2"
                title="Saved Ads"
              >
                ❤️ <span className="text-sm">Saved</span>
              </Link>
              <Link
                to="/ads/create"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-[20px] font-medium text-white transition-opacity hover:opacity-90 bg-[var(--color-primary)]"
              >
                <span className="text-lg leading-none">+</span> Add ad
              </Link>
              <Link
                to={`/profile/${user.userId}`}
                className="relative w-10 h-10 flex items-center justify-center rounded-full font-bold text-white transition-opacity hover:opacity-90 shadow-sm text-sm bg-[var(--color-primary)]"
              >
                {user.name.substring(0, 2).toUpperCase()}
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full" />
              </Link>
              <button
                onClick={logout}
                className="text-gray-400 hover:text-red-400 transition-colors cursor-pointer ml-1"
                title="Logout"
              >
                <span className="text-lg">🚪</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-6 py-2.5 rounded-[20px] font-medium transition-all border border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-[20px] font-medium text-white transition-opacity hover:opacity-90 bg-[var(--color-primary)]"
              >
                <span className="text-lg leading-none">+</span> Add ad
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
