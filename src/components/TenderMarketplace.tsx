import { useState } from 'react';
import { FileText, LogOut, Search, Filter, MapPin, Calendar, DollarSign, Award, Clock, TrendingUp, ChevronDown } from 'lucide-react';
import { User } from '../App';
import { mockTenders } from '../lib/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TenderMarketplaceProps {
  user: User | null;
  onNavigate: (page: string, tenderId?: string) => void;
  onLogout: () => void;
}

export function TenderMarketplace({ user, onNavigate, onLogout }: TenderMarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    minValue: '',
    maxValue: '',
    location: '',
    deadline: 'all',
    pointsEligible: false,
    auctionType: 'all'
  });

  const categories = [
    'all',
    'Infrastructure',
    'Technology',
    'Transport',
    'Healthcare IT',
    'Energy',
    'Education',
    'Water & Sanitation',
    'E-Governance'
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDeadline = (date: Date) => {
    const days = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Expired';
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `${days} days left`;
  };

  const filteredTenders = mockTenders.filter(tender => {
    if (searchQuery && !tender.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !tender.department.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !tender.category.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    if (filters.category !== 'all' && tender.category !== filters.category) {
      return false;
    }

    if (filters.minValue && tender.estimatedValue < parseInt(filters.minValue)) {
      return false;
    }

    if (filters.maxValue && tender.estimatedValue > parseInt(filters.maxValue)) {
      return false;
    }

    if (filters.location && !tender.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }

    if (filters.pointsEligible && !tender.isPointsEligible) {
      return false;
    }

    if (filters.auctionType !== 'all' && tender.auctionType !== filters.auctionType) {
      return false;
    }

    if (filters.deadline === 'today') {
      const days = Math.ceil((tender.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      if (days !== 0) return false;
    } else if (filters.deadline === 'week') {
      const days = Math.ceil((tender.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      if (days > 7) return false;
    } else if (filters.deadline === 'month') {
      const days = Math.ceil((tender.deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
      if (days > 30) return false;
    }

    return true;
  });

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
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => user ? onNavigate('dashboard') : onNavigate('landing')}>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="font-bold text-gray-900">TenderHub</div>
              </div>
              
              {user && (
                <div className="hidden md:flex items-center gap-6">
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className="text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => onNavigate('marketplace')}
                    className="text-blue-600 font-medium"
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
              )}
            </div>
            
            <div className="flex items-center gap-4">
              {user ? (
                <>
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
                </>
              ) : (
                <>
                  <button
                    onClick={() => onNavigate('login')}
                    className="text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => onNavigate('register')}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Tender Marketplace</h1>
          <p className="text-gray-600">Browse and bid on {filteredTenders.length} active government tenders</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title, department, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-5 h-5" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Auction Type</label>
                <select
                  value={filters.auctionType}
                  onChange={(e) => setFilters({ ...filters, auctionType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Types</option>
                  <option value="open">Open Auction</option>
                  <option value="sealed">Sealed Bid</option>
                  <option value="reverse">Reverse Auction</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deadline</label>
                <select
                  value={filters.deadline}
                  onChange={(e) => setFilters({ ...filters, deadline: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Deadlines</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Value (₹)</label>
                <input
                  type="number"
                  value={filters.minValue}
                  onChange={(e) => setFilters({ ...filters, minValue: e.target.value })}
                  placeholder="10000000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Value (₹)</label>
                <input
                  type="number"
                  value={filters.maxValue}
                  onChange={(e) => setFilters({ ...filters, maxValue: e.target.value })}
                  placeholder="1000000000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  placeholder="Delhi, Mumbai..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={filters.pointsEligible}
                    onChange={(e) => setFilters({ ...filters, pointsEligible: e.target.checked })}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Points Eligible Only</span>
                </label>
              </div>

              <div className="flex items-end gap-2">
                <button
                  onClick={() => setFilters({
                    category: 'all',
                    minValue: '',
                    maxValue: '',
                    location: '',
                    deadline: 'all',
                    pointsEligible: false,
                    auctionType: 'all'
                  })}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tender Grid */}
        {filteredTenders.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No tenders found</h3>
            <p className="text-gray-600">Try adjusting your filters or search query</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTenders.map((tender) => (
              <div
                key={tender.id}
                className="bg-white rounded-xl border border-gray-200 hover:shadow-xl transition-all cursor-pointer group overflow-hidden"
                onClick={() => onNavigate('tender-detail', tender.id)}
              >
                <div className="h-40 bg-gradient-to-br from-blue-500 to-indigo-600 relative overflow-hidden">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1708358131361-93680cf7b4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBpbmZyYXN0cnVjdHVyZSUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcwMjIyOTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt={tender.title}
                    className="w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                    <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-xs font-medium">
                      {tender.category}
                    </span>
                    {tender.isPointsEligible && (
                      <span className="bg-orange-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        {tender.pointsEarned} pts
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-white/90 text-sm font-medium">{tender.id}</div>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {tender.title}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-4">{tender.department}</p>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <MapPin className="w-3 h-3" />
                    {tender.location}
                  </div>

                  <div className="space-y-2 mb-4 pb-4 border-b border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Estimated Value</span>
                      <span className="text-sm font-bold text-gray-900">{formatCurrency(tender.estimatedValue)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Purchase Cost</span>
                      <span className="text-sm font-bold text-green-600">{formatCurrency(tender.purchaseCost)}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span className="text-gray-600">{formatDeadline(tender.deadline)}</span>
                    </div>
                    {tender.totalBids && (
                      <div className="flex items-center gap-1 text-sm text-blue-600">
                        <TrendingUp className="w-4 h-4" />
                        {tender.totalBids} bids
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded capitalize">
                      {tender.auctionType}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded capitalize ${
                      tender.status === 'active' ? 'bg-green-100 text-green-700' :
                      tender.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {tender.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
