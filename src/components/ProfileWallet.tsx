import { useState } from 'react';
import { FileText, LogOut, Wallet, Award, History, Settings, CreditCard, Download, CheckCircle, TrendingUp, ShoppingCart } from 'lucide-react';
import { User } from '../App';

interface ProfileWalletProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface Transaction {
  id: string;
  type: 'purchase' | 'refund' | 'deposit' | 'withdrawal';
  description: string;
  amount: number;
  points?: number;
  timestamp: Date;
  status: 'completed' | 'pending' | 'failed';
}

const mockTransactions: Transaction[] = [
  {
    id: 'txn-001',
    type: 'purchase',
    description: 'Construction of 4-Lane Highway - Phase 2',
    amount: -25000,
    points: 2500,
    timestamp: new Date('2026-02-04T10:30:00'),
    status: 'completed'
  },
  {
    id: 'txn-002',
    type: 'deposit',
    description: 'Wallet Top-up',
    amount: 500000,
    timestamp: new Date('2026-02-03T14:00:00'),
    status: 'completed'
  },
  {
    id: 'txn-003',
    type: 'purchase',
    description: 'Smart City Surveillance System',
    amount: -15000,
    points: 1500,
    timestamp: new Date('2026-02-02T11:20:00'),
    status: 'completed'
  },
  {
    id: 'txn-004',
    type: 'purchase',
    description: 'Solar Power Plant Installation',
    amount: -30000,
    points: 3000,
    timestamp: new Date('2026-02-01T09:15:00'),
    status: 'completed'
  },
  {
    id: 'txn-005',
    type: 'refund',
    description: 'Tender Cancellation - Water Treatment',
    amount: 18000,
    timestamp: new Date('2026-01-30T16:45:00'),
    status: 'completed'
  }
];

export function ProfileWallet({ user, onNavigate, onLogout }: ProfileWalletProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'wallet' | 'transactions'>('profile');

  if (!user) {
    onNavigate('login');
    return null;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Math.abs(amount));
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'bronze':
        return 'from-amber-700 to-amber-900';
      case 'silver':
        return 'from-gray-400 to-gray-600';
      case 'gold':
        return 'from-yellow-400 to-yellow-600';
      case 'platinum':
        return 'from-indigo-400 to-purple-600';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  const getTierBadgeColor = (tier: string) => {
    switch (tier) {
      case 'bronze':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'silver':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'gold':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'platinum':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="font-bold text-gray-900">TenderHub</div>
              </div>
              
              <div className="hidden md:flex items-center gap-6">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => onNavigate('marketplace')}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Marketplace
                </button>
                <button
                  onClick={() => onNavigate('rewards')}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Rewards
                </button>
                <button
                  onClick={() => onNavigate('analytics')}
                  className="text-gray-700 hover:text-gray-900 transition-colors"
                >
                  Analytics
                </button>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900 text-right">{user.company || user.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{user.tier} Tier</div>
                </div>
                <div className={`w-10 h-10 bg-gradient-to-br ${getTierColor(user.tier)} rounded-lg flex items-center justify-center text-white font-bold`}>
                  {user.name.charAt(0)}
                </div>
              </button>
              <button
                onClick={onLogout}
                className="text-gray-600 hover:text-gray-900 transition-colors p-2"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile & Wallet</h1>
          <p className="text-gray-600">Manage your account and transactions</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'profile'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Settings className="w-5 h-5" />
                Profile
              </div>
            </button>
            <button
              onClick={() => setActiveTab('wallet')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'wallet'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Wallet className="w-5 h-5" />
                Wallet
              </div>
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'transactions'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <History className="w-5 h-5" />
                Transactions
              </div>
            </button>
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-gray-200 p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Company Information</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user.company || user.name}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        GST Number
                      </label>
                      <input
                        type="text"
                        defaultValue="22AAAAA0000A1Z5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        PAN Number
                      </label>
                      <input
                        type="text"
                        defaultValue="ABCDE1234F"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Registered Address
                    </label>
                    <textarea
                      rows={3}
                      defaultValue="123 Business Park, Sector 18, Gurugram, Haryana - 122015"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4">Verification Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Email</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Phone</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">KYC</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">GST</span>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                </div>
              </div>

              <div className={`bg-gradient-to-br ${getTierColor(user.tier)} rounded-xl p-6 text-white`}>
                <div className="text-sm mb-2">Your Tier</div>
                <div className="text-3xl font-bold mb-4 capitalize">{user.tier}</div>
                <div className="text-sm opacity-90">
                  Earn more points to upgrade to the next tier and unlock exclusive benefits.
                </div>
                <button
                  onClick={() => onNavigate('rewards')}
                  className="w-full mt-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  View Rewards
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Tab */}
        {activeTab === 'wallet' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-8 text-white mb-6">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-sm opacity-90 mb-2">Available Balance</div>
                    <div className="text-4xl font-bold">{formatCurrency(user.walletBalance)}</div>
                  </div>
                  <Wallet className="w-16 h-16 opacity-20" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm opacity-90 mb-1">Reward Points</div>
                    <div className="text-2xl font-bold">{user.rewardPoints.toLocaleString()}</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="text-sm opacity-90 mb-1">Points Value</div>
                    <div className="text-2xl font-bold">₹{(user.rewardPoints * 10).toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors">
                    <CreditCard className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="font-bold text-gray-900 mb-1">Add Money</div>
                  <div className="text-sm text-gray-600">Top up your wallet</div>
                </button>

                <button className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors">
                    <Download className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="font-bold text-gray-900 mb-1">Withdraw</div>
                  <div className="text-sm text-gray-600">Transfer to bank</div>
                </button>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Total Spent</span>
                      <span className="font-bold text-gray-900">₹456,000</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: '65%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Points Earned</span>
                      <span className="font-bold text-orange-600">{user.rewardPoints.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-600" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-3">Payment Methods</h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-gray-600" />
                        <div className="text-sm font-medium text-gray-900">•••• 4567</div>
                      </div>
                      <span className="text-xs text-green-600">Primary</span>
                    </div>
                  </div>
                  <button className="w-full text-blue-600 hover:text-blue-700 text-sm font-medium">
                    + Add Payment Method
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === 'transactions' && (
          <div>
            <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Transaction History</h2>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                  <Download className="w-4 h-4" />
                  Download Report
                </button>
              </div>

              <div className="space-y-3">
                {mockTransactions.map((txn) => (
                  <div
                    key={txn.id}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        txn.type === 'purchase' ? 'bg-red-100' :
                        txn.type === 'deposit' ? 'bg-green-100' :
                        txn.type === 'refund' ? 'bg-blue-100' :
                        'bg-gray-100'
                      }`}>
                        {txn.type === 'purchase' && <ShoppingCart className="w-5 h-5 text-red-600" />}
                        {txn.type === 'deposit' && <TrendingUp className="w-5 h-5 text-green-600" />}
                        {txn.type === 'refund' && <Download className="w-5 h-5 text-blue-600" />}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{txn.description}</div>
                        <div className="text-xs text-gray-500">{formatDate(txn.timestamp)}</div>
                        {txn.points && (
                          <div className="text-xs text-orange-600 mt-1">+{txn.points} points earned</div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {txn.amount > 0 ? '+' : ''}{formatCurrency(txn.amount)}
                      </div>
                      <div className={`text-xs ${
                        txn.status === 'completed' ? 'text-green-600' :
                        txn.status === 'pending' ? 'text-orange-600' :
                        'text-red-600'
                      }`}>
                        {txn.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
