import { FileText, LogOut, TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react';
import { User } from '../App';

interface AnalyticsProps {
  user: User | null;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function Analytics({ user, onNavigate, onLogout }: AnalyticsProps) {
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

  // Mock data for charts
  const monthlySpending = [
    { month: 'Aug', amount: 85000 },
    { month: 'Sep', amount: 120000 },
    { month: 'Oct', amount: 95000 },
    { month: 'Nov', amount: 145000 },
    { month: 'Dec', amount: 180000 },
    { month: 'Jan', amount: 160000 },
    { month: 'Feb', amount: 220000 }
  ];

  const tenderStats = [
    { category: 'Purchased', count: 24, percentage: 100 },
    { category: 'Bid Placed', count: 18, percentage: 75 },
    { category: 'Won', count: 8, percentage: 33 },
    { category: 'Lost', count: 10, percentage: 42 }
  ];

  const categoryBreakdown = [
    { category: 'Infrastructure', count: 8, amount: 285000 },
    { category: 'Technology', count: 6, amount: 125000 },
    { category: 'Transport', count: 4, amount: 95000 },
    { category: 'Healthcare', count: 3, amount: 68000 },
    { category: 'Energy', count: 3, amount: 83000 }
  ];

  const maxSpending = Math.max(...monthlySpending.map(m => m.amount));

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
                  className="text-blue-600 font-medium"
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
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
            <p className="text-gray-600">Track your tender performance and spending insights</p>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-5 h-5" />
            Export Report
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">Total Spent</div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₹656K</div>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>+18% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">Win Rate</div>
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">44%</div>
            <div className="flex items-center gap-1 text-sm text-blue-600">
              <TrendingUp className="w-4 h-4" />
              <span>+5% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">Avg Bid Value</div>
              <TrendingDown className="w-5 h-5 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₹36.4K</div>
            <div className="flex items-center gap-1 text-sm text-orange-600">
              <TrendingDown className="w-4 h-4" />
              <span>-3% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">ROI</div>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">285%</div>
            <div className="flex items-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>+12% from last month</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Spending Over Time */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Spending Over Time</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                Last 7 Months
              </div>
            </div>

            <div className="space-y-4">
              {monthlySpending.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{item.month} 2026</span>
                    <span className="text-sm font-bold text-gray-900">₹{(item.amount / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(item.amount / maxSpending) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-gray-900">₹656K</div>
                <div className="text-xs text-gray-600">Total Spent</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">₹94K</div>
                <div className="text-xs text-gray-600">Monthly Avg</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">₹220K</div>
                <div className="text-xs text-gray-600">Highest Month</div>
              </div>
            </div>
          </div>

          {/* Tender Performance */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Tender Performance</h2>
            
            <div className="space-y-4 mb-6">
              {tenderStats.map((stat, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{stat.category}</span>
                    <span className="text-sm font-bold text-gray-900">{stat.count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        stat.category === 'Won' ? 'bg-green-600' :
                        stat.category === 'Lost' ? 'bg-red-600' :
                        stat.category === 'Bid Placed' ? 'bg-blue-600' :
                        'bg-gray-400'
                      }`}
                      style={{ width: `${stat.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pie Chart Representation */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-gray-900">44%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-600 rounded"></div>
                  <span className="text-gray-700">Won: 8</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded"></div>
                  <span className="text-gray-700">Lost: 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Spending by Category</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Tenders</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Amount Spent</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Avg per Tender</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Share</th>
                </tr>
              </thead>
              <tbody>
                {categoryBreakdown.map((cat, index) => {
                  const totalAmount = categoryBreakdown.reduce((sum, c) => sum + c.amount, 0);
                  const share = ((cat.amount / totalAmount) * 100).toFixed(1);
                  
                  return (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-900">{cat.category}</td>
                      <td className="py-4 px-4 text-gray-700">{cat.count}</td>
                      <td className="py-4 px-4 text-gray-900 font-bold">₹{(cat.amount / 1000).toFixed(0)}K</td>
                      <td className="py-4 px-4 text-gray-700">₹{(cat.amount / cat.count / 1000).toFixed(1)}K</td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden max-w-[100px]">
                            <div 
                              className="h-full bg-blue-600 rounded-full"
                              style={{ width: `${share}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-700 min-w-[40px]">{share}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 mb-3">💡 Key Insight</h3>
            <p className="text-sm text-blue-800">
              Your win rate improved by 5% this month. Focus on Infrastructure tenders where you have the highest success rate (62%).
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="font-bold text-green-900 mb-3">📈 Growth Opportunity</h3>
            <p className="text-sm text-green-800">
              Technology sector shows high demand with lower competition. Consider allocating more budget to these tenders.
            </p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6">
            <h3 className="font-bold text-orange-900 mb-3">⚠️ Recommendation</h3>
            <p className="text-sm text-orange-800">
              You're close to reaching Gold tier. Purchase 2 more tenders this month to unlock 15% discount benefits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
