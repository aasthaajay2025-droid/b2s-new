import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, createContext, useContext, ReactNode } from 'react';
import { Toaster } from './components/ui/sonner';

// Import pages (will create these)
import LandingPage from './components/pages/LandingPage';
import LoginPage from './components/pages/LoginPage';
import RegisterPage from './components/pages/RegisterPage';
import VendorDashboard from './components/pages/VendorDashboard';
import TenderMarketplace from './components/pages/TenderMarketplace';
import TenderDetail from './components/pages/TenderDetail';
import LiveAuction from './components/pages/LiveAuction';
import ProfileWallet from './components/pages/ProfileWallet';
import RewardsPoints from './components/pages/RewardsPoints';
import PointsStore from './components/pages/PointsStore';
import Analytics from './components/pages/Analytics';
import AdminPanel from './components/pages/AdminPanel';

// Auth Context
interface User {
  id: string;
  name: string;
  email: string;
  role: 'vendor' | 'government' | 'admin';
  company?: string;
  verified: boolean;
  walletBalance: number;
  rewardPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Auth Provider Component
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, role: string) => {
    // Mock login - in production this would call an API
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockUser: User = {
      id: '1',
      name: role === 'admin' ? 'Admin User' : 'Rajesh Kumar',
      email,
      role: role as User['role'],
      company: role === 'vendor' ? 'TechBuild Solutions Pvt Ltd' : undefined,
      verified: true,
      walletBalance: 150000,
      rewardPoints: 2450,
      tier: 'Gold'
    };
    
    setUser(mockUser);
  };

  const register = async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newUser: User = {
      id: Math.random().toString(),
      name: data.name,
      email: data.email,
      role: data.role,
      company: data.company,
      verified: false,
      walletBalance: 0,
      rewardPoints: 0,
      tier: 'Bronze'
    };
    
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Protected Route Component
function ProtectedRoute({ children, allowedRoles }: { children: ReactNode; allowedRoles?: User['role'][] }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Main App Component
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-slate-50">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/marketplace" element={<TenderMarketplace />} />
            <Route path="/tender/:id" element={<TenderDetail />} />

            {/* Vendor Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={['vendor']}>
                  <VendorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={['vendor', 'government']}>
                  <ProfileWallet />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rewards"
              element={
                <ProtectedRoute allowedRoles={['vendor']}>
                  <RewardsPoints />
                </ProtectedRoute>
              }
            />
            <Route
              path="/points-store"
              element={
                <ProtectedRoute allowedRoles={['vendor']}>
                  <PointsStore />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute allowedRoles={['vendor']}>
                  <Analytics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/auction/:id"
              element={
                <ProtectedRoute allowedRoles={['vendor']}>
                  <LiveAuction />
                </ProtectedRoute>
              }
            />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminPanel />
                </ProtectedRoute>
              }
            />
          </Routes>

          <Toaster position="top-right" />
        </div>
      </AuthProvider>
    </Router>
  );
}
