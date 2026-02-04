import { useState } from 'react';
import { FileText, LogOut, MapPin, Calendar, DollarSign, Award, Clock, Download, FileCheck, TrendingUp, ArrowRight, CheckCircle, Building } from 'lucide-react';
import { User } from '../App';
import { mockTenders } from '../lib/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TenderDetailProps {
  tenderId: string | null;
  user: User | null;
  onNavigate: (page: string, tenderId?: string) => void;
  onLogout: () => void;
}

export function TenderDetail({ tenderId, user, onNavigate, onLogout }: TenderDetailProps) {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);

  const tender = mockTenders.find(t => t.id === tenderId);

  if (!tender) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tender Not Found</h2>
          <button
            onClick={() => onNavigate('marketplace')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← Back to Marketplace
          </button>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const formatDeadline = (date: Date) => {
    const days = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Expired';
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `${days} days`;
  };

  const handlePurchase = () => {
    if (!user) {
      onNavigate('login');
      return;
    }
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    setIsPurchased(true);
    setShowPurchaseModal(false);
    // In a real app, this would update the user's wallet and purchased tenders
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
        <button
          onClick={() => onNavigate('marketplace')}
          className="text-gray-600 hover:text-gray-900 flex items-center gap-2 mb-6"
        >
          ← Back to Marketplace
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-blue-500 to-indigo-600 relative overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1708358131361-93680cf7b4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBpbmZyYXN0cnVjdHVyZSUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcwMjIyOTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt={tender.title}
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-white/90 backdrop-blur-sm text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                      {tender.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      tender.status === 'active' ? 'bg-green-500/90 text-white' :
                      tender.status === 'upcoming' ? 'bg-blue-500/90 text-white' :
                      'bg-gray-500/90 text-white'
                    }`}>
                      {tender.status}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold text-white mb-2">{tender.title}</h1>
                  <p className="text-white/90 text-sm">{tender.id}</p>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Estimated Value</div>
                    <div className="text-lg font-bold text-gray-900">{formatCurrency(tender.estimatedValue)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Purchase Cost</div>
                    <div className="text-lg font-bold text-green-600">{formatCurrency(tender.purchaseCost)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Deadline</div>
                    <div className="text-lg font-bold text-orange-600">{formatDeadline(tender.deadline)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Points Earned</div>
                    <div className="text-lg font-bold text-blue-600">{tender.pointsEarned} pts</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Building className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-xs text-gray-500">Issuing Department</div>
                      <div className="text-sm font-medium text-gray-900">{tender.department}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-xs text-gray-500">Location</div>
                      <div className="text-sm font-medium text-gray-900">{tender.location}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <Calendar className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-xs text-gray-500">Deadline</div>
                      <div className="text-sm font-medium text-gray-900">{formatDate(tender.deadline)}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-gray-600" />
                    <div>
                      <div className="text-xs text-gray-500">Auction Type</div>
                      <div className="text-sm font-medium text-gray-900 capitalize">{tender.auctionType} Auction</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Tender Description</h2>
              <p className="text-gray-700 leading-relaxed">{tender.description}</p>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Tender Documents</h2>
              {isPurchased || user ? (
                <div className="space-y-3">
                  {tender.documents.map((doc, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileCheck className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{doc}</div>
                          <div className="text-xs text-gray-500">PDF Document • 2.4 MB</div>
                        </div>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 p-2">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg">
                  <FileCheck className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">Purchase this tender to access documents</p>
                  <button
                    onClick={handlePurchase}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Purchase Now →
                  </button>
                </div>
              )}
            </div>

            {/* Current Bidding Status */}
            {tender.currentBid && (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Current Bidding Status</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="text-sm text-blue-600 mb-1">Current Highest Bid</div>
                    <div className="text-2xl font-bold text-blue-700">{formatCurrency(tender.currentBid)}</div>
                  </div>
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Total Bids</div>
                    <div className="text-2xl font-bold text-gray-900">{tender.totalBids}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Purchase Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-sm text-gray-600 mb-2">Purchase Cost</div>
                <div className="text-4xl font-bold text-gray-900 mb-1">{formatCurrency(tender.purchaseCost)}</div>
                {tender.isPointsEligible && (
                  <div className="flex items-center justify-center gap-2 text-orange-600">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-medium">Earn {tender.pointsEarned} points</span>
                  </div>
                )}
              </div>

              {isPurchased ? (
                <div className="space-y-3">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="font-medium text-green-900">Already Purchased</div>
                    <div className="text-sm text-green-700">Access documents above</div>
                  </div>
                  <button
                    onClick={() => onNavigate('auction', tender.id)}
                    className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    Enter Live Auction <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handlePurchase}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 mb-4"
                >
                  Purchase Tender <ArrowRight className="w-5 h-5" />
                </button>
              )}

              <div className="space-y-3 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Processing Fee</span>
                  <span className="font-medium text-gray-900">₹0</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Points Earned</span>
                  <span className="font-medium text-orange-600">+{tender.pointsEarned}</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="font-medium text-gray-900">Total</span>
                  <span className="text-xl font-bold text-gray-900">{formatCurrency(tender.purchaseCost)}</span>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 mb-3">Why Purchase This Tender?</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Access complete tender documentation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Participate in live auction bidding</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Earn {tender.pointsEarned} reward points</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Secure & government-verified process</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Confirm Purchase</h2>
            <p className="text-gray-600 mb-6">
              You are about to purchase tender documents for <strong>{tender.title}</strong>
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600">Purchase Cost</span>
                <span className="font-bold text-gray-900">{formatCurrency(tender.purchaseCost)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Points Earned</span>
                <span className="font-bold text-orange-600">+{tender.pointsEarned}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
