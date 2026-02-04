import { useState } from 'react';
import { FileText, LogOut, Users, TrendingUp, DollarSign, CheckCircle, XCircle, Clock, Eye, Settings, AlertCircle } from 'lucide-react';
import { User } from '../App';
import { mockTenders, platformStats } from '../lib/mockData';

interface AdminPanelProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function AdminPanel({ user, onNavigate, onLogout }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tenders' | 'users' | 'auctions'>('overview');

  if (!user || user.role !== 'admin') {
    onNavigate('dashboard');
    return null;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const pendingTenders = mockTenders.filter(t => t.status === 'upcoming').length;
  const activeTenders = mockTenders.filter(t => t.status === 'active').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">TenderHub Admin</div>
                  <div className="text-xs text-gray-500">Platform Management</div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 px-4 py-2 bg-purple-50 rounded-lg">
                <div>
                  <div className="text-sm font-medium text-gray-900 text-right">{user.name}</div>
                  <div className="text-xs text-purple-600">System Admin</div>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0)}
                </div>
              </div>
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage platform operations, tenders, and user activities</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'overview'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('tenders')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'tenders'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Tender Management
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'users'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab('auctions')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'auctions'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Auction Monitoring
            </button>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+12%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{platformStats.liveTenders}</div>
                <div className="text-sm text-gray-600">Active Tenders</div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+8%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{platformStats.registeredVendors.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Vendors</div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-indigo-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+15%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{formatCurrency(platformStats.totalValue / 1000000000)}B</div>
                <div className="text-sm text-gray-600">Total Value</div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-xs text-green-600 font-medium">+22%</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{platformStats.successfulAuctions}</div>
                <div className="text-sm text-gray-600">Successful Auctions</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Activity</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">New vendor registered</div>
                      <div className="text-sm text-gray-600">Acme Construction Ltd - 2 minutes ago</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Tender published</div>
                      <div className="text-sm text-gray-600">Metro Rail Project Phase 3 - 15 minutes ago</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">Auction completed</div>
                      <div className="text-sm text-gray-600">Highway Construction - 1 hour ago</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">KYC pending review</div>
                      <div className="text-sm text-gray-600">5 vendors awaiting verification - 2 hours ago</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">System Health</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">Server Uptime</span>
                      <span className="text-sm font-bold text-green-600">99.9%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: '99.9%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">Database Performance</span>
                      <span className="text-sm font-bold text-green-600">95%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: '95%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">API Response Time</span>
                      <span className="text-sm font-bold text-blue-600">120ms</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">Storage Used</span>
                      <span className="text-sm font-bold text-orange-600">68%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-600 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">24.5K</div>
                      <div className="text-xs text-gray-600">Daily Active Users</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600">156</div>
                      <div className="text-xs text-gray-600">Live Auctions</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tender Management Tab */}
        {activeTab === 'tenders' && (
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Tender Management</h2>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                + Create New Tender
              </button>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tender ID</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Title</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Department</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Value</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTenders.slice(0, 6).map((tender) => (
                      <tr key={tender.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4 font-medium text-blue-600">{tender.id}</td>
                        <td className="py-4 px-4 text-gray-900">{tender.title.substring(0, 40)}...</td>
                        <td className="py-4 px-4 text-gray-600 text-sm">{tender.department.substring(0, 25)}...</td>
                        <td className="py-4 px-4 text-gray-900 font-bold">{formatCurrency(tender.estimatedValue)}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            tender.status === 'active' ? 'bg-green-100 text-green-700' :
                            tender.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {tender.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button className="text-blue-600 hover:text-blue-700 p-1">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-700 p-1">
                              <Settings className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* User Management Tab */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">User Management</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="text-3xl font-bold text-blue-900 mb-1">12,543</div>
                  <div className="text-sm text-blue-700">Total Vendors</div>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="text-3xl font-bold text-green-900 mb-1">11,892</div>
                  <div className="text-sm text-green-700">KYC Verified</div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="text-3xl font-bold text-yellow-900 mb-1">651</div>
                  <div className="text-sm text-yellow-700">Pending Verification</div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">User ID</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Company Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tier</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">KYC Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['Larsen & Toubro Ltd', 'Reliance Infrastructure', 'Tata Projects', 'Adani Group', 'Shapoorji Pallonji'].map((company, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4 font-medium text-blue-600">USR-{String(index + 1).padStart(4, '0')}</td>
                        <td className="py-4 px-4 text-gray-900">{company}</td>
                        <td className="py-4 px-4 text-gray-600 text-sm">{company.toLowerCase().replace(/\s+/g, '')}@company.com</td>
                        <td className="py-4 px-4">
                          <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 capitalize">
                            {index === 0 ? 'platinum' : index === 1 ? 'gold' : index === 2 ? 'silver' : 'bronze'}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </td>
                        <td className="py-4 px-4">
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Auction Monitoring Tab */}
        {activeTab === 'auctions' && (
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Live Auction Monitoring</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {mockTenders.filter(t => t.status === 'active' && t.totalBids).slice(0, 5).map((tender) => (
                  <div key={tender.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{tender.title}</h3>
                        <div className="text-sm text-gray-600">{tender.id} • {tender.department}</div>
                      </div>
                      <span className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                        Live
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 mb-1">Current Bid</div>
                        <div className="font-bold text-gray-900">{formatCurrency(tender.currentBid || 0)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Total Bids</div>
                        <div className="font-bold text-blue-600">{tender.totalBids}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Bidders</div>
                        <div className="font-bold text-gray-900">{Math.floor((tender.totalBids || 0) / 1.5)}</div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Time Left</div>
                        <div className="font-bold text-orange-600">
                          {Math.ceil((tender.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                        </div>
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
