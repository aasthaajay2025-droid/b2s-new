import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import { useAuth } from '../../App';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import {
  Trophy,
  Star,
  Gift,
  Zap,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Crown,
  Award,
  TrendingUp
} from 'lucide-react';
import { tierBenefits } from '../../lib/mockData';
import { motion } from 'motion/react';

export default function RewardsPoints() {
  const { user } = useAuth();

  if (!user) return null;

  const currentTier = tierBenefits[user.tier];
  const tiers = Object.entries(tierBenefits);

  const pointsHistory = [
    { id: '1', description: 'Tender purchase - NHAI/2026/HW/001', points: 500, date: '2026-02-01T14:30:00', type: 'earned' },
    { id: '2', description: 'Tier upgrade bonus', points: 250, date: '2026-01-28T10:00:00', type: 'bonus' },
    { id: '3', description: 'Tender purchase - EDU/2026/IT/045', points: 150, date: '2026-01-25T16:20:00', type: 'earned' },
    { id: '4', description: 'Redeemed for tender access', points: -300, date: '2026-01-22T11:15:00', type: 'redeemed' },
    { id: '5', description: 'Tender purchase - SMART/2026/DEV/012', points: 250, date: '2026-01-20T09:30:00', type: 'earned' },
  ];

  const benefits = [
    {
      tier: 'All Members',
      icon: Star,
      color: 'from-gray-400 to-gray-500',
      perks: [
        'Earn 1 point per ₹1,000 spent',
        'Access to all public tenders',
        'Email notifications',
        'Basic support'
      ]
    },
    {
      tier: 'Silver',
      icon: Award,
      color: 'from-gray-400 to-gray-500',
      perks: [
        'All Bronze benefits',
        '1.2x points multiplier',
        '5% discount on tender fees',
        'Priority email support'
      ]
    },
    {
      tier: 'Gold',
      icon: Crown,
      color: 'from-yellow-400 to-yellow-600',
      perks: [
        'All Silver benefits',
        '1.5x points multiplier',
        '10% discount on tender fees',
        'Early access to new tenders',
        'Dedicated account manager'
      ]
    },
    {
      tier: 'Platinum',
      icon: Sparkles,
      color: 'from-purple-400 to-purple-600',
      perks: [
        'All Gold benefits',
        '2x points multiplier',
        '15% discount on tender fees',
        'VIP early access',
        '24/7 priority support',
        'Exclusive tender opportunities'
      ]
    },
  ];

  const nextTier = user.tier === 'Platinum' ? null : 
    user.tier === 'Gold' ? 'Platinum' :
    user.tier === 'Silver' ? 'Gold' : 'Silver';
  const nextTierPoints = nextTier ? tierBenefits[nextTier as keyof typeof tierBenefits].minPoints : 0;
  const tierProgress = nextTier ? ((user.rewardPoints - currentTier.minPoints) / (nextTierPoints - currentTier.minPoints)) * 100 : 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
                <Trophy className="mr-1 h-3 w-3" />
                Rewards Program
              </Badge>
              <h1 className="text-4xl font-bold mb-4">Your Rewards</h1>
              <p className="text-xl text-blue-100 mb-6">
                Earn points on every tender purchase and unlock exclusive benefits
              </p>
              
              <div className="flex items-center gap-4">
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 flex-1">
                  <p className="text-sm text-blue-100 mb-1">Available Points</p>
                  <p className="text-3xl font-bold">{user.rewardPoints.toLocaleString()}</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 flex-1">
                  <p className="text-sm text-blue-100 mb-1">Current Tier</p>
                  <Badge className={`bg-gradient-to-r ${currentTier.color} text-white text-lg px-4 py-1`}>
                    {user.tier}
                  </Badge>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-2xl"></div>
                <Card className="relative border-0 shadow-2xl bg-white/10 backdrop-blur-lg text-white">
                  <CardContent className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-full bg-gradient-to-br ${currentTier.color}`}>
                          <Trophy className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-blue-100">Membership Tier</p>
                          <p className="text-2xl font-bold">{user.tier}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Zap className="h-5 w-5 text-yellow-300" />
                        <span>{currentTier.pointsMultiplier}x Points Multiplier</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Gift className="h-5 w-5 text-yellow-300" />
                        <span>{currentTier.discount}% Tender Fee Discount</span>
                      </div>
                      {currentTier.earlyAccess && (
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-yellow-300" />
                          <span>Early Access to Tenders</span>
                        </div>
                      )}
                    </div>

                    <Link to="/points-store" className="mt-6 block">
                      <Button className="w-full bg-white text-blue-600 hover:bg-blue-50">
                        Redeem Points
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tier Progress */}
        {nextTier && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold mb-1">Progress to {nextTier}</h3>
                  <p className="text-sm text-gray-600">
                    {(nextTierPoints - user.rewardPoints).toLocaleString()} more points needed
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{user.rewardPoints.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">/ {nextTierPoints.toLocaleString()} pts</p>
                </div>
              </div>
              <Progress value={tierProgress} className="h-3" />
              <p className="text-xs text-gray-600 mt-2">
                {tierProgress.toFixed(1)}% complete
              </p>
            </CardContent>
          </Card>
        )}

        {/* Benefits Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Membership Tiers & Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              const isCurrentTier = benefit.tier === user.tier;

              return (
                <motion.div
                  key={benefit.tier}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className={`h-full ${isCurrentTier ? 'ring-2 ring-blue-500 shadow-lg' : ''}`}>
                    <CardHeader>
                      <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${benefit.color} mb-4 w-fit`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="flex items-center justify-between">
                        {benefit.tier}
                        {isCurrentTier && (
                          <Badge className="bg-blue-100 text-blue-700">Current</Badge>
                        )}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {benefit.perks.map((perk, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Points History */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Points History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pointsHistory.map((item) => (
                    <div key={item.id} className="flex items-start gap-4 pb-4 border-b last:border-0">
                      <div className={`p-2 rounded-lg mt-1 ${
                        item.type === 'earned' ? 'bg-green-100' :
                        item.type === 'bonus' ? 'bg-purple-100' :
                        'bg-red-100'
                      }`}>
                        {item.type === 'earned' ? (
                          <Trophy className="h-4 w-4 text-green-600" />
                        ) : item.type === 'bonus' ? (
                          <Gift className="h-4 w-4 text-purple-600" />
                        ) : (
                          <Award className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium mb-1">{item.description}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(item.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          item.points > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.points > 0 ? '+' : ''}{item.points}
                        </p>
                        <p className="text-xs text-gray-600">points</p>
                      </div>
                    </div>
                  ))}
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
                <Link to="/points-store">
                  <Button className="w-full justify-start">
                    <Gift className="mr-2 h-4 w-4" />
                    Redeem Points
                  </Button>
                </Link>
                <Link to="/marketplace">
                  <Button className="w-full justify-start" variant="outline">
                    <Trophy className="mr-2 h-4 w-4" />
                    Earn More Points
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* How to Earn */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  How to Earn Points
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 flex-shrink-0">
                    <span className="font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <p className="font-medium">Purchase Tenders</p>
                    <p className="text-gray-600">Earn points on every tender you purchase</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100 flex-shrink-0">
                    <span className="font-bold text-purple-600">2</span>
                  </div>
                  <div>
                    <p className="font-medium">Win Contracts</p>
                    <p className="text-gray-600">Bonus points when you win tenders</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 flex-shrink-0">
                    <span className="font-bold text-amber-600">3</span>
                  </div>
                  <div>
                    <p className="font-medium">Tier Upgrades</p>
                    <p className="text-gray-600">Get bonus points when you level up</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Points Formula */}
            <Card>
              <CardHeader>
                <CardTitle>Points Formula</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg">
                  <p className="text-center font-mono text-lg font-bold text-blue-600">
                    ₹1,000 = 1 Point
                  </p>
                </div>
                <p className="text-gray-600">
                  Your <span className="font-semibold">{user.tier}</span> tier gives you a{' '}
                  <span className="font-semibold text-blue-600">{currentTier.pointsMultiplier}x multiplier</span>
                </p>
                <div className="pt-3 border-t">
                  <p className="text-xs text-gray-600">Example:</p>
                  <p className="text-xs text-gray-700 mt-1">
                    Tender fee: ₹50,000<br />
                    Base points: 50<br />
                    Your points: <span className="font-semibold text-green-600">
                      {50 * currentTier.pointsMultiplier}
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
