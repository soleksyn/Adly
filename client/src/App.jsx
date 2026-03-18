import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SavedProvider } from './context/SavedContext';
import { SearchProvider } from './context/SearchContext';
import { CategoryProvider } from './context/CategoryContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import CreateAd from './pages/CreateAd';
import EditAd from './pages/EditAd';
import AdDetail from './pages/AdDetail';
import Profile from './pages/Profile';
import Saved from './pages/Saved';

function RootRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>;
  return user ? <Navigate to="/ads" replace /> : <Landing />;
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="text-center py-20 text-sm text-[var(--color-primary)]">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <CategoryProvider>
        <SavedProvider>
          <SearchProvider>
            <BrowserRouter>
              <div className="min-h-screen bg-[var(--color-app-bg)] text-[var(--color-dark)]">
                <Navbar />
              <Routes>
                <Route path="/" element={<RootRoute />} />
                <Route path="/ads" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/ads/create" element={<ProtectedRoute><CreateAd /></ProtectedRoute>} />
                <Route path="/ads/:id" element={<AdDetail />} />
                <Route path="/ads/:id/edit" element={<ProtectedRoute><EditAd /></ProtectedRoute>} />
                <Route path="/profile/:id" element={<Profile />} />
                <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
              </Routes>
            </div>
          </BrowserRouter>
        </SearchProvider>
      </SavedProvider>
      </CategoryProvider>
    </AuthProvider>
  );
}
