import { FileText, LogOut, Award, TrendingUp, Star, Gift, Zap, Crown, CheckCircle, Lock } from 'lucide-react';
import { User } from '../App';

interface RewardsPointsProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

const tierBenefits = {
  bronze: {
    minPoints: 0,
    benefits: [
      'Basic access to all tenders',
      '5% discount on tender purchases',
      'Email notifications',
      'Standard support'
    ]
  },
  silver: {
    minPoints: 10000,
    benefits: [
      'All Bronze benefits',
      '10% discount on tender purchases',
      'Early access to selected tenders (1 day)',
      'Priority email support',
      'Quarterly performance reports'
    ]
  },
  gold: {
    minPoints: 25000,
    benefits: [
      'All Silver benefits',
      '15% discount on tender purchases',
      'Early access to all tenders (2 days)',
      'Dedicated account manager',
      'Monthly strategy calls',
      'Premium analytics dashboard'
    ]
  },
  platinum: {
    minPoints: 50000,
    benefits: [
      'All Gold benefits',
      '20% discount on tender purchases',
      'Exclusive tender access (3 days early)',
      'VIP support hotline',
      'Tender consulting services',
      'Custom tender alerts',
      'Annual business review'
    ]
  }
};

export function RewardsPoints({ user, onNavigate, onLogout }: RewardsPointsProps) {
  if (!user) {
    onNavigate('login');
    return null;
  }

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

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'bronze':
        return <Award className="w-8 h-8" />;
      case 'silver':
        return <Star className="w-8 h-8" />;
      case 'gold':
        return <Gift className="w-8 h-8" />;
      case 'platinum':
        return <Crown className="w-8 h-8" />;
      default:
        return <Award className="w-8 h-8" />;
    }
  };

  const getNextTier = (currentTier: string): string | null => {
    const tiers = ['bronze', 'silver', 'gold', 'platinum'];
    const currentIndex = tiers.indexOf(currentTier);
    return currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : null;
  };

  const nextTier = getNextTier(user.tier);
  const currentTierPoints = tierBenefits[user.tier as keyof typeof tierBenefits].minPoints;
  const nextTierPoints = nextTier ? tierBenefits[nextTier as keyof typeof tierBenefits].minPoints : user.rewardPoints;
  const progressPercentage = nextTier 
    ? ((user.rewardPoints - currentTierPoints) / (nextTierPoints - currentTierPoints)) * 100
    : 100;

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
                  className="text-blue-600 font-medium"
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Rewards & Points</h1>
          <p className="text-gray-600">Earn points, unlock benefits, and save on tender purchases</p>
        </div>

        {/* Current Points Card */}
        <div className={`bg-gradient-to-br ${getTierColor(user.tier)} rounded-2xl p-8 text-white mb-8`}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm opacity-90 mb-2">Your Reward Points</div>
              <div className="text-5xl font-bold mb-1">{user.rewardPoints.toLocaleString()}</div>
              <div className="text-sm opacity-90">Points Value: ₹{(user.rewardPoints * 10).toLocaleString()}</div>
            </div>
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              {getTierIcon(user.tier)}
            </div>
          </div>

          {nextTier && (
            <div>
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="opacity-90">Progress to {nextTier} tier</span>
                <span className="font-medium">{user.rewardPoints.toLocaleString()} / {nextTierPoints.toLocaleString()}</span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white/50 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs opacity-75 mt-2">
                {nextTierPoints - user.rewardPoints} points until {nextTier} tier
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/20">
            <div>
              <div className="text-2xl font-bold">{user.tier === 'bronze' ? '5' : user.tier === 'silver' ? '10' : user.tier === 'gold' ? '15' : '20'}%</div>
              <div className="text-xs opacity-90">Discount Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold">24</div>
              <div className="text-xs opacity-90">Tenders Purchased</div>
            </div>
            <div>
              <div className="text-2xl font-bold">₹{(user.rewardPoints * 10 * 0.1).toLocaleString()}</div>
              <div className="text-xs opacity-90">Saved This Month</div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('points-store')}
            className="w-full mt-6 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 text-white py-3 rounded-xl transition-colors font-medium flex items-center justify-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Redeem Points in Store
          </button>
        </div>

        {/* How to Earn Points */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Earn Points</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                100
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Purchase Tenders</h3>
              <p className="text-sm text-gray-600">Earn 100 points for every ₹1,000 spent on tender purchases</p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                500
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Win Tenders</h3>
              <p className="text-sm text-gray-600">Bonus 500 points for every tender you successfully win</p>
            </div>

            <div className="text-center p-6 bg-orange-50 rounded-xl">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                1000
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Referrals</h3>
              <p className="text-sm text-gray-600">Get 1,000 points for each vendor you refer who makes a purchase</p>
            </div>
          </div>
        </div>

        {/* Tier Benefits */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Tier Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(tierBenefits).map(([tier, data]) => {
              const isCurrentTier = user.tier === tier;
              const isUnlocked = user.rewardPoints >= data.minPoints;
              
              return (
                <div
                  key={tier}
                  className={`rounded-xl border-2 overflow-hidden transition-all ${
                    isCurrentTier 
                      ? 'border-blue-500 shadow-lg' 
                      : isUnlocked 
                        ? 'border-green-300' 
                        : 'border-gray-200'
                  }`}
                >
                  <div className={`bg-gradient-to-br ${getTierColor(tier)} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      {getTierIcon(tier)}
                      {isCurrentTier && (
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                      {!isUnlocked && (
                        <Lock className="w-5 h-5 opacity-50" />
                      )}
                    </div>
                    <h3 className="text-2xl font-bold capitalize mb-2">{tier}</h3>
                    <div className="text-sm opacity-90">{data.minPoints.toLocaleString()}+ points</div>
                  </div>

                  <div className="p-6 bg-white">
                    <ul className="space-y-3">
                      {data.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                            isUnlocked ? 'text-green-600' : 'text-gray-300'
                          }`} />
                          <span className={isUnlocked ? 'text-gray-700' : 'text-gray-400'}>
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {!isUnlocked && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="text-xs text-gray-500 mb-2">
                          {data.minPoints - user.rewardPoints} points to unlock
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${getTierColor(tier)}`}
                            style={{ width: `${(user.rewardPoints / data.minPoints) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Points Formula */}
        <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Points Formula</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Earning Points</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tender Purchase (₹10,000)</span>
                  <span className="font-bold text-blue-600">+1,000 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Tender Won</span>
                  <span className="font-bold text-green-600">+500 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Referral</span>
                  <span className="font-bold text-orange-600">+1,000 pts</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Points Value</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">100 Points</span>
                  <span className="font-bold text-gray-900">= ₹1,000 value</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">1,000 Points</span>
                  <span className="font-bold text-gray-900">= ₹10,000 value</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Your {user.rewardPoints.toLocaleString()} Points</span>
                  <span className="font-bold text-blue-600">= ₹{(user.rewardPoints * 10).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
