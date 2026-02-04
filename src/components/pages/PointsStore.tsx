import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import { useAuth } from '../../App';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import {
  Trophy,
  Gift,
  Sparkles,
  MapPin,
  Calendar,
  IndianRupee,
  Building2,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { mockTenders } from '../../lib/mockData';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function PointsStore() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [selectedTender, setSelectedTender] = useState<any>(null);
  const [redeemDialog, setRedeemDialog] = useState(false);

  if (!user) return null;

  const pointsRedeemableTenders = mockTenders.filter(t => t.redeemableWithPoints);

  const handleRedeem = (tender: any) => {
    setSelectedTender(tender);
    setRedeemDialog(true);
  };

  const confirmRedeem = () => {
    if (!selectedTender) return;

    if (user.rewardPoints >= (selectedTender.pointsCost || 0)) {
      updateUser({ rewardPoints: user.rewardPoints - (selectedTender.pointsCost || 0) });
      toast.success(`Successfully redeemed ${selectedTender.pointsCost} points for tender access!`);
      setRedeemDialog(false);
      
      setTimeout(() => {
        navigate(`/tender/${selectedTender.id}`);
      }, 1000);
    } else {
      toast.error('Insufficient points');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
              <Gift className="mr-1 h-3 w-3" />
              Points Store
            </Badge>
            <h1 className="text-4xl font-bold mb-4">Redeem Your Points</h1>
            <p className="text-xl text-purple-100 mb-6">
              Use your reward points to unlock exclusive tenders and save on tender fees
            </p>
            
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 inline-block">
              <p className="text-sm text-purple-100 mb-2">Your Available Points</p>
              <div className="flex items-center gap-3">
                <Trophy className="h-8 w-8 text-yellow-300" />
                <p className="text-4xl font-bold">{user.rewardPoints.toLocaleString()}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Info Banner */}
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-blue-100">
                <Sparkles className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-2">How Points Redemption Works</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    Use points instead of paying tender document fees
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    Points are instantly deducted from your account
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    Redeemed tenders appear in your dashboard immediately
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Points Redemption Options */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Available for Points Redemption</h2>
              <p className="text-gray-600 mt-1">
                {pointsRedeemableTenders.length} tenders can be unlocked with your points
              </p>
            </div>
          </div>

          {pointsRedeemableTenders.length === 0 ? (
            <Card>
              <CardContent className="py-16 text-center">
                <Gift className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No tenders available for redemption</h3>
                <p className="text-gray-600 mb-4">Check back later for new redemption opportunities</p>
                <Link to="/marketplace">
                  <Button>
                    Browse All Tenders
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pointsRedeemableTenders.map((tender, index) => {
                const canAfford = user.rewardPoints >= (tender.pointsCost || 0);

                return (
                  <motion.div
                    key={tender.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className={`h-full flex flex-col ${!canAfford ? 'opacity-75' : ''}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <Badge variant="outline">{tender.category}</Badge>
                          {canAfford ? (
                            <Badge className="bg-green-100 text-green-700 gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Affordable
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="gap-1">
                              <AlertCircle className="h-3 w-3" />
                              More points needed
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="line-clamp-2 text-lg">{tender.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <div className="space-y-3 mb-4 flex-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Building2 className="h-4 w-4" />
                            <span className="line-clamp-1">{tender.department}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span>{tender.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <IndianRupee className="h-4 w-4" />
                            <span>Est. ₹{(tender.estimatedValue / 10000000).toFixed(2)}Cr</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>
                              {Math.ceil((new Date(tender.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}d left
                            </span>
                          </div>
                        </div>

                        <div className="border-t pt-4 mt-auto">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-sm text-gray-600">Redeem with</p>
                              <div className="flex items-center gap-1">
                                <Trophy className="h-5 w-5 text-amber-500" />
                                <span className="text-2xl font-bold text-amber-600">
                                  {tender.pointsCost}
                                </span>
                                <span className="text-sm text-gray-600">points</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">Normal Price</p>
                              <p className="text-sm line-through text-gray-500">
                                ₹{tender.purchaseCost.toLocaleString('en-IN')}
                              </p>
                            </div>
                          </div>

                          <Button 
                            className="w-full"
                            onClick={() => handleRedeem(tender)}
                            disabled={!canAfford}
                          >
                            {canAfford ? (
                              <>
                                <Gift className="mr-2 h-4 w-4" />
                                Redeem Now
                              </>
                            ) : (
                              <>
                                <AlertCircle className="mr-2 h-4 w-4" />
                                Need {(tender.pointsCost || 0) - user.rewardPoints} more points
                              </>
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Earn More Points CTA */}
        <Card className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
          <CardContent className="p-8 text-center">
            <Trophy className="h-12 w-12 mx-auto mb-4 text-yellow-300" />
            <h3 className="text-2xl font-bold mb-2">Need More Points?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Purchase more tenders to earn additional reward points and unlock premium benefits
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/marketplace">
                <Button size="lg" variant="secondary">
                  Browse Tenders
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/rewards">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30">
                  View Rewards Program
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Redeem Confirmation Dialog */}
      <Dialog open={redeemDialog} onOpenChange={setRedeemDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Points Redemption</DialogTitle>
            <DialogDescription>
              You're about to redeem points for tender access
            </DialogDescription>
          </DialogHeader>

          {selectedTender && (
            <div className="space-y-4 py-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Tender</p>
                <p className="font-semibold">{selectedTender.title}</p>
                <p className="text-sm text-gray-600">{selectedTender.tenderId}</p>
              </div>

              <div className="flex justify-between items-center p-4 bg-amber-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-600" />
                  <span className="font-medium">Points to Redeem</span>
                </div>
                <span className="text-2xl font-bold text-amber-600">
                  {selectedTender.pointsCost}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Current Balance:</span>
                <span className="font-semibold">{user.rewardPoints.toLocaleString()} points</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">After Redemption:</span>
                <span className="font-semibold text-blue-600">
                  {(user.rewardPoints - (selectedTender.pointsCost || 0)).toLocaleString()} points
                </span>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
                  <CheckCircle2 className="inline h-4 w-4 mr-1" />
                  You're saving ₹{selectedTender.purchaseCost.toLocaleString('en-IN')} by using points
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setRedeemDialog(false)}>
              Cancel
            </Button>
            <Button onClick={confirmRedeem}>
              <Gift className="mr-2 h-4 w-4" />
              Confirm Redemption
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
