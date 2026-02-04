import { useState } from 'react';
import { FileText, LogOut, Award, Zap, MapPin, Building, Clock, CheckCircle } from 'lucide-react';
import { User } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PointsStoreProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

interface PointsTender {
  id: string;
  title: string;
  department: string;
  category: string;
  description: string;
  estimatedValue: number;
  pointsCost: number;
  deadline: Date;
  location: string;
}

const pointsTenders: PointsTender[] = [
  {
    id: 'PTS-2026-001',
    title: 'Office Supplies Procurement for Government Schools',
    department: 'Department of Education, Delhi',
    category: 'Education',
    description: 'Supply of office stationery, teaching aids, and consumables for 50 government schools.',
    estimatedValue: 5000000,
    pointsCost: 5000,
    deadline: new Date('2026-03-10'),
    location: 'Delhi'
  },
  {
    id: 'PTS-2026-002',
    title: 'IT Equipment Maintenance Services',
    department: 'Municipal Corporation',
    category: 'Technology',
    description: 'Annual maintenance contract for computers, printers, and networking equipment.',
    estimatedValue: 8000000,
    pointsCost: 8000,
    deadline: new Date('2026-03-25'),
    location: 'Mumbai, Maharashtra'
  },
  {
    id: 'PTS-2026-003',
    title: 'Vehicle Fleet Management System',
    department: 'Transport Department',
    category: 'Transport',
    description: 'GPS-based fleet tracking and management system for 200 government vehicles.',
    estimatedValue: 12000000,
    pointsCost: 12000,
    deadline: new Date('2026-04-05'),
    location: 'Bangalore, Karnataka'
  },
  {
    id: 'PTS-2026-004',
    title: 'Public Park Landscaping & Maintenance',
    department: 'Horticulture Department',
    category: 'Infrastructure',
    description: 'Landscaping, plantation, and 1-year maintenance of 10 public parks.',
    estimatedValue: 6500000,
    pointsCost: 6500,
    deadline: new Date('2026-03-18'),
    location: 'Pune, Maharashtra'
  },
  {
    id: 'PTS-2026-005',
    title: 'Medical Equipment Supply for PHCs',
    department: 'Health Department',
    category: 'Healthcare',
    description: 'Supply of basic medical equipment and diagnostic tools for Primary Health Centers.',
    estimatedValue: 15000000,
    pointsCost: 15000,
    deadline: new Date('2026-04-12'),
    location: 'Uttar Pradesh'
  },
  {
    id: 'PTS-2026-006',
    title: 'Solar Street Lighting Installation',
    department: 'Municipal Corporation',
    category: 'Energy',
    description: 'Installation of 500 solar-powered LED street lights in rural areas.',
    estimatedValue: 10000000,
    pointsCost: 10000,
    deadline: new Date('2026-03-30'),
    location: 'Rajasthan'
  }
];

export function PointsStore({ user, onNavigate, onLogout }: PointsStoreProps) {
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedTender, setSelectedTender] = useState<PointsTender | null>(null);

  if (!user) {
    onNavigate('login');
    return null;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDeadline = (date: Date) => {
    const days = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return `${days} days left`;
  };

  const handleRedeem = (tender: PointsTender) => {
    if (user.rewardPoints < tender.pointsCost) {
      alert('Insufficient points!');
      return;
    }
    setSelectedTender(tender);
    setShowRedeemModal(true);
  };

  const confirmRedeem = () => {
    setShowRedeemModal(false);
    alert('Tender unlocked successfully! Check your dashboard for details.');
    // In real app, update user points and add tender to purchased list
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
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-2 flex items-center gap-2">
                <Award className="w-5 h-5 text-orange-600" />
                <span className="font-bold text-orange-900">{user.rewardPoints.toLocaleString()}</span>
                <span className="text-sm text-orange-700">points</span>
              </div>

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
        {/* Header */}
        <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-10 h-10" />
                <h1 className="text-4xl font-bold">Points Store</h1>
              </div>
              <p className="text-lg opacity-90 mb-2">
                Redeem your reward points to unlock exclusive tenders
              </p>
              <div className="text-sm opacity-75">
                1 Point = ₹10 value • No cash purchase required
              </div>
            </div>

            <div className="text-right">
              <div className="text-sm opacity-90 mb-2">Your Available Points</div>
              <div className="text-5xl font-bold">{user.rewardPoints.toLocaleString()}</div>
              <div className="text-sm opacity-75 mt-2">
                Worth ₹{(user.rewardPoints * 10).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <Zap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-blue-900 mb-2">How Points Store Works</h3>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• Use your reward points instead of cash to purchase tender documents</li>
                <li>• Tenders in this store are exclusively for points redemption</li>
                <li>• Points are deducted instantly upon successful redemption</li>
                <li>• Unlocked tenders appear in your dashboard with full access</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tenders Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Tenders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pointsTenders.map((tender) => {
              const canAfford = user.rewardPoints >= tender.pointsCost;
              
              return (
                <div
                  key={tender.id}
                  className={`bg-white rounded-xl border-2 overflow-hidden transition-all ${
                    canAfford ? 'border-gray-200 hover:shadow-xl hover:border-orange-300' : 'border-gray-200 opacity-60'
                  }`}
                >
                  <div className="h-40 bg-gradient-to-br from-orange-500 to-red-600 relative overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1708358131361-93680cf7b4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBpbmZyYXN0cnVjdHVyZSUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcwMjIyOTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt={tender.title}
                      className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      <span className="bg-white/90 backdrop-blur-sm text-orange-600 px-3 py-1 rounded-full text-xs font-medium">
                        {tender.category}
                      </span>
                      <div className="bg-orange-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                        <Award className="w-4 h-4" />
                        {tender.pointsCost.toLocaleString()}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white/90 text-sm font-medium">{tender.id}</div>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">
                      {tender.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{tender.description}</p>

                    <div className="space-y-2 mb-4 pb-4 border-b border-gray-100">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Building className="w-3 h-3" />
                        {tender.department}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        {tender.location}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {formatDeadline(tender.deadline)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-xs text-gray-500">Estimated Value</div>
                        <div className="text-sm font-bold text-gray-900">{formatCurrency(tender.estimatedValue)}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">Points Required</div>
                        <div className="text-lg font-bold text-orange-600">{tender.pointsCost.toLocaleString()}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRedeem(tender)}
                      disabled={!canAfford}
                      className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                        canAfford
                          ? 'bg-orange-600 text-white hover:bg-orange-700'
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? (
                        <>
                          <Zap className="w-4 h-4" />
                          Redeem with Points
                        </>
                      ) : (
                        <>Insufficient Points</>
                      )}
                    </button>

                    {!canAfford && (
                      <div className="text-xs text-center text-red-600 mt-2">
                        Need {(tender.pointsCost - user.rewardPoints).toLocaleString()} more points
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Redeem Modal */}
      {showRedeemModal && selectedTender && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Confirm Redemption</h2>
            <p className="text-gray-600 mb-6">
              You are about to redeem <strong>{selectedTender.pointsCost.toLocaleString()} points</strong> to unlock:
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-gray-900 mb-2">{selectedTender.title}</h3>
              <div className="text-sm text-gray-600 mb-3">{selectedTender.department}</div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Points Cost:</span>
                <span className="font-bold text-orange-600">{selectedTender.pointsCost.toLocaleString()} pts</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-gray-600">Your Balance After:</span>
                <span className="font-bold text-gray-900">{(user.rewardPoints - selectedTender.pointsCost).toLocaleString()} pts</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowRedeemModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmRedeem}
                className="flex-1 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
