import { useState } from 'react';
import { FileText, Mail, Lock, ArrowRight, Shield, CheckCircle } from 'lucide-react';
import { User } from '../App';

interface LoginProps {
  onNavigate: (page: string) => void;
  onLogin: (user: User) => void;
}

export function Login({ onNavigate, onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock authentication
    if (email && password) {
      // Demo vendor account
      if (email === 'vendor@example.com') {
        onLogin({
          id: 'user-001',
          name: 'Acme Infrastructure Pvt Ltd',
          email: email,
          role: 'vendor',
          company: 'Acme Infrastructure Pvt Ltd',
          kycVerified: true,
          walletBalance: 2500000,
          rewardPoints: 18500,
          tier: 'gold'
        });
        return;
      }

      // Demo admin account
      if (email === 'admin@tenderhub.gov.in') {
        onLogin({
          id: 'admin-001',
          name: 'System Administrator',
          email: email,
          role: 'admin',
          kycVerified: true,
          walletBalance: 0,
          rewardPoints: 0,
          tier: 'platinum'
        });
        return;
      }

      // Any other email for demo purposes
      onLogin({
        id: 'user-' + Date.now(),
        name: email.split('@')[0],
        email: email,
        role: 'vendor',
        company: 'Demo Company',
        kycVerified: true,
        walletBalance: 500000,
        rewardPoints: 5000,
        tier: 'silver'
      });
    } else {
      setError('Please enter both email and password');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">TenderHub</div>
              <div className="text-sm text-gray-600">Government Procurement Platform</div>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome Back to TenderHub
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Access your dashboard to track tenders, manage bids, and earn rewards.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Real-time Bidding</div>
                <div className="text-sm text-gray-600">Participate in live auctions instantly</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Reward Points</div>
                <div className="text-sm text-gray-600">Earn points on every tender purchase</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Secure & Transparent</div>
                <div className="text-sm text-gray-600">Government-verified platform</div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="text-sm text-blue-800">
              <strong>Demo Accounts:</strong><br />
              Vendor: vendor@example.com<br />
              Admin: admin@tenderhub.gov.in<br />
              Password: any
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Sign In</h2>
            <p className="text-gray-600">Enter your credentials to access your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-gray-600">Don't have an account? </span>
            <button
              onClick={() => onNavigate('register')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Register Now
            </button>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
            <Shield className="w-4 h-4" />
            <span>Secured by Government of India SSL Certificate</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onNavigate('landing')}
        className="absolute top-4 left-4 text-gray-600 hover:text-gray-900 flex items-center gap-2"
      >
        ← Back to Home
      </button>
    </div>
  );
}
