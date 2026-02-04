import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import { useAuth } from '../../App';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import {
  ShoppingCart,
  Trophy,
  IndianRupee,
  TrendingUp,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Award,
  Target,
  FileText
} from 'lucide-react';
import { mockTenders, mockTransactions, getTierFromPoints, tierBenefits } from '../../lib/mockData';
import { motion } from 'motion/react';

export default function VendorDashboard() {
  const { user, updateUser } = useAuth();

  if (!user) return null;

  const purchasedTenders = mockTenders.slice(0, 5);
  const recentActivity = mockTransactions.slice(0, 8);

  const stats = [
    {
      title: 'Tenders Purchased',
      value: '24',
      change: '+3 this month',
      icon: ShoppingCart,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Tenders Won',
      value: '9',
      change: '37.5% win rate',
      icon: Trophy,
      color: 'from-amber-500 to-amber-600',
    },
    {
      title: 'Total Spent',
      value: `₹${(2145000).toLocaleString('en-IN')}`,
      change: '-₹45K vs last month',
      icon: IndianRupee,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Reward Points',
      value: user.rewardPoints.toLocaleString(),
      change: `${user.tier} Tier`,
      icon: Award,
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const currentTier = tierBenefits[user.tier];
  const nextTier = user.tier === 'Platinum' ? null : 
    user.tier === 'Gold' ? 'Platinum' :
    user.tier === 'Silver' ? 'Gold' : 'Silver';
  const nextTierPoints = nextTier ? tierBenefits[nextTier as keyof typeof tierBenefits].minPoints : 0;
  const tierProgress = nextTier ? ((user.rewardPoints - currentTier.minPoints) / (nextTierPoints - currentTier.minPoints)) * 100 : 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}!</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-gray-600">Current Tier</p>
                <Badge className={`bg-gradient-to-r ${currentTier.color} text-white text-lg px-4 py-1`}>
                  {user.tier}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-xs text-green-600">{stat.change}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tier Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Tier Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                {nextTier ? (
                  <>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm text-gray-600">Current: <span className="font-semibold">{user.tier}</span></p>
                        <p className="text-sm text-gray-600">Next: <span className="font-semibold">{nextTier}</span></p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">{user.rewardPoints.toLocaleString()}</p>
                        <p className="text-xs text-gray-600">/ {nextTierPoints.toLocaleString()} pts</p>
                      </div>
                    </div>
                    <Progress value={tierProgress} className="h-2 mb-3" />
                    <p className="text-sm text-gray-600">
                      {(nextTierPoints - user.rewardPoints).toLocaleString()} more points to unlock {nextTier} tier benefits
                    </p>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <Trophy className="h-12 w-12 text-purple-500 mx-auto mb-3" />
                    <p className="font-semibold mb-1">Congratulations!</p>
                    <p className="text-sm text-gray-600">You've reached the highest tier - Platinum</p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-semibold mb-2">Your {user.tier} Benefits:</p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>{currentTier.discount}% Discount</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      <span>{currentTier.pointsMultiplier}x Points</span>
                    </div>
                    {currentTier.earlyAccess && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span>Early Access</span>
                      </div>
                    )}
                  </div>
                </div>

                <Link to="/rewards">
                  <Button className="w-full mt-4" variant="outline">
                    View All Tier Benefits
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Active Tenders */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>My Active Tenders</CardTitle>
                  <Link to="/marketplace">
                    <Button variant="ghost" size="sm">
                      View All
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {purchasedTenders.slice(0, 3).map((tender) => {
                    const now = new Date();
                    const deadline = new Date(tender.deadline);
                    const daysLeft = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

                    return (
                      <div
                        key={tender.id}
                        className="flex items-start gap-4 p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">{tender.category}</Badge>
                            <Badge className={
                              daysLeft <= 3 ? 'bg-red-100 text-red-700' :
                              daysLeft <= 7 ? 'bg-amber-100 text-amber-700' :
                              'bg-green-100 text-green-700'
                            }>
                              {daysLeft}d left
                            </Badge>
                          </div>
                          <h4 className="font-semibold mb-1 line-clamp-1">{tender.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{tender.tenderId}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                              <IndianRupee className="h-3 w-3" />
                              ₹{(tender.estimatedValue / 10000000).toFixed(2)}Cr
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(tender.deadline).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                        </div>
                        <Link to={`/auction/${tender.id}`}>
                          <Button size="sm">
                            Place Bid
                          </Button>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((transaction) => {
                    const getIcon = () => {
                      switch (transaction.type) {
                        case 'purchase': return <ShoppingCart className="h-4 w-4 text-blue-600" />;
                        case 'bid': return <FileText className="h-4 w-4 text-purple-600" />;
                        case 'points_earned': return <Trophy className="h-4 w-4 text-amber-600" />;
                        case 'refund': return <IndianRupee className="h-4 w-4 text-green-600" />;
                        default: return <Clock className="h-4 w-4 text-gray-600" />;
                      }
                    };

                    const getTypeLabel = () => {
                      switch (transaction.type) {
                        case 'purchase': return 'Purchased Tender';
                        case 'bid': return 'Placed Bid';
                        case 'points_earned': return 'Earned Points';
                        case 'refund': return 'Refund Received';
                        default: return 'Transaction';
                      }
                    };

                    return (
                      <div key={transaction.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                        <div className="mt-1 p-2 rounded-lg bg-slate-50">
                          {getIcon()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium mb-1">{getTypeLabel()}</p>
                          <p className="text-xs text-gray-600 truncate">{transaction.tenderTitle}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(transaction.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          {transaction.amount && (
                            <p className="text-sm font-semibold">
                              ₹{transaction.amount.toLocaleString('en-IN')}
                            </p>
                          )}
                          {transaction.points && (
                            <p className="text-xs text-green-600">+{transaction.points} pts</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/marketplace">
                  <Button className="w-full justify-start" variant="outline">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Browse Tenders
                  </Button>
                </Link>
                <Link to="/points-store">
                  <Button className="w-full justify-start" variant="outline">
                    <Trophy className="mr-2 h-4 w-4" />
                    Redeem Points
                  </Button>
                </Link>
                <Link to="/analytics">
                  <Button className="w-full justify-start" variant="outline">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    View Analytics
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button className="w-full justify-start" variant="outline">
                    <IndianRupee className="mr-2 h-4 w-4" />
                    Manage Wallet
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Account Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Account Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Wallet Balance</span>
                  <span className="font-semibold">₹{user.walletBalance.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Reward Points</span>
                  <span className="font-semibold text-amber-600">{user.rewardPoints.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Membership Tier</span>
                  <Badge className={`bg-gradient-to-r ${currentTier.color} text-white`}>
                    {user.tier}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">KYC Status</span>
                  {user.verified ? (
                    <Badge className="bg-green-100 text-green-700 gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="gap-1">
                      <AlertCircle className="h-3 w-3" />
                      Pending
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <Trophy className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">First Win</p>
                      <p className="text-xs text-gray-600">Won your first tender</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                      <ShoppingCart className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Active Bidder</p>
                      <p className="text-xs text-gray-600">Purchased 20+ tenders</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 opacity-50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                      <Award className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Elite Vendor</p>
                      <p className="text-xs text-gray-600">Reach Platinum tier</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
