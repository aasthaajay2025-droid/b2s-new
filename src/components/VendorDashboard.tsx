import { FileText, LogOut, TrendingUp, ShoppingCart, Award, DollarSign, Clock, CheckCircle, XCircle, AlertCircle, Download } from 'lucide-react';
import { User } from '../App';
import { mockTenders } from '../lib/mockData';

interface VendorDashboardProps {
  user: User | null;
  onNavigate: (page: string, tenderId?: string) => void;
  onLogout: () => void;
}

interface Activity {
  id: string;
  type: 'purchase' | 'bid' | 'won' | 'lost';
  tender: string;
  tenderId: string;
  amount: number;
  timestamp: Date;
  status: string;
}

const mockActivities: Activity[] = [
  {
    id: 'act-001',
    type: 'won',
    tender: 'Smart City Surveillance System - 5000 CCTV Cameras',
    tenderId: 'TND-2026-002',
    amount: 118000000,
    timestamp: new Date('2026-02-03T14:30:00'),
    status: 'Won auction'
  },
  {
    id: 'act-002',
    type: 'bid',
    tender: 'Construction of 4-Lane Highway - Phase 2',
    tenderId: 'TND-2026-001',
    amount: 445000000,
    timestamp: new Date('2026-02-04T10:15:00'),
    status: 'Bid submitted'
  },
  {
    id: 'act-003',
    type: 'purchase',
    tender: 'Solar Power Plant Installation (100 MW)',
    tenderId: 'TND-2026-005',
    amount: 30000,
    timestamp: new Date('2026-02-04T09:00:00'),
    status: 'Document purchased'
  },
  {
    id: 'act-004',
    type: 'lost',
    tender: 'Hospital Management Software for 50 Government Hospitals',
    tenderId: 'TND-2026-004',
    amount: 82000000,
    timestamp: new Date('2026-02-01T16:45:00'),
    status: 'Outbid'
  },
  {
    id: 'act-005',
    type: 'purchase',
    tender: 'Bulk Procurement of Electric Buses (500 Units)',
    tenderId: 'TND-2026-003',
    amount: 20000,
    timestamp: new Date('2026-01-31T11:20:00'),
    status: 'Document purchased'
  }
];

interface TenderStatus {
  id: string;
  title: string;
  status: 'active' | 'won' | 'lost' | 'pending';
  myBid?: number;
  currentBid?: number;
  deadline: Date;
}

const mockTenderStatuses: TenderStatus[] = [
  {
    id: 'TND-2026-001',
    title: 'Construction of 4-Lane Highway - Phase 2',
    status: 'active',
    myBid: 445000000,
    currentBid: 445000000,
    deadline: new Date('2026-03-15')
  },
  {
    id: 'TND-2026-002',
    title: 'Smart City Surveillance System - 5000 CCTV Cameras',
    status: 'won',
    myBid: 118000000,
    currentBid: 118000000,
    deadline: new Date('2026-02-28')
  },
  {
    id: 'TND-2026-003',
    title: 'Bulk Procurement of Electric Buses (500 Units)',
    status: 'active',
    myBid: 275000000,
    currentBid: 270000000,
    deadline: new Date('2026-03-20')
  },
  {
    id: 'TND-2026-004',
    title: 'Hospital Management Software',
    status: 'lost',
    myBid: 82000000,
    currentBid: 79000000,
    deadline: new Date('2026-04-10')
  }
];

export function VendorDashboard({ user, onNavigate, onLogout }: VendorDashboardProps) {
  if (!user) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'won':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'lost':
        return <XCircle className="w-5 h-5 text-red-600" />;
      case 'bid':
        return <TrendingUp className="w-5 h-5 text-blue-600" />;
      case 'purchase':
        return <ShoppingCart className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'won':
        return 'bg-green-50 border-green-200';
      case 'lost':
        return 'bg-red-50 border-red-200';
      case 'bid':
        return 'bg-blue-50 border-blue-200';
      case 'purchase':
        return 'bg-indigo-50 border-indigo-200';
    }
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
                  className="text-blue-600 font-medium"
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
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 rounded-lg transition-colors"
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user.company || user.name}! 👋
          </h1>
          <p className="text-gray-600">Here's what's happening with your tenders today</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-xs text-green-600 font-medium">+12%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">24</div>
            <div className="text-sm text-gray-600">Tenders Purchased</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-xs text-green-600 font-medium">+8%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-sm text-gray-600">Tenders Won</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="text-xs text-red-600 font-medium">-5%</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(456000)}</div>
            <div className="text-sm text-gray-600">Total Spent</div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => onNavigate('rewards')}>
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-xs text-green-600 font-medium">+250</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{user.rewardPoints.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Reward Points</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className={`flex items-start gap-4 p-4 rounded-lg border ${getActivityColor(activity.type)} cursor-pointer hover:shadow-md transition-shadow`}
                      onClick={() => onNavigate('tender-detail', activity.tenderId)}
                    >
                      <div className="flex-shrink-0 mt-1">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 mb-1">{activity.status}</div>
                        <div className="text-sm text-gray-600 mb-2">{activity.tender}</div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{formatDate(activity.timestamp)}</span>
                          <span>•</span>
                          <span className="font-medium">{formatCurrency(activity.amount)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tender Status Tracking */}
          <div>
            <div className="bg-white rounded-xl border border-gray-200 mb-6">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Active Tenders</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockTenderStatuses.map((tender) => (
                    <div
                      key={tender.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => onNavigate('tender-detail', tender.id)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="text-sm font-medium text-gray-900 line-clamp-2 flex-1">
                          {tender.title}
                        </div>
                        {tender.status === 'won' && (
                          <span className="flex-shrink-0 ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                            Won
                          </span>
                        )}
                        {tender.status === 'lost' && (
                          <span className="flex-shrink-0 ml-2 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                            Lost
                          </span>
                        )}
                        {tender.status === 'active' && tender.myBid === tender.currentBid && (
                          <span className="flex-shrink-0 ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            Leading
                          </span>
                        )}
                        {tender.status === 'active' && tender.myBid !== tender.currentBid && (
                          <span className="flex-shrink-0 ml-2 px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                            Outbid
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-gray-500 mb-3">{tender.id}</div>
                      {tender.myBid && (
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Your Bid:</span>
                            <span className="font-medium text-gray-900">{formatCurrency(tender.myBid)}</span>
                          </div>
                          {tender.currentBid && tender.currentBid !== tender.myBid && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Current Bid:</span>
                              <span className="font-medium text-blue-600">{formatCurrency(tender.currentBid)}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
              <h3 className="font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('marketplace')}
                  className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white py-3 rounded-lg transition-all text-sm font-medium"
                >
                  Browse New Tenders
                </button>
                <button
                  onClick={() => onNavigate('points-store')}
                  className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white py-3 rounded-lg transition-all text-sm font-medium"
                >
                  Redeem Points
                </button>
                <button
                  onClick={() => onNavigate('profile')}
                  className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white py-3 rounded-lg transition-all text-sm font-medium"
                >
                  View Wallet
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
