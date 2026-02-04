import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../App';
import Navbar from '../layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Progress } from '../ui/progress';
import {
  Gavel,
  Clock,
  TrendingDown,
  Users,
  Zap,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Trophy,
  Timer,
  IndianRupee
} from 'lucide-react';
import { mockTenders } from '../../lib/mockData';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function LiveAuction() {
  const { id } = useParams();
  const { user } = useAuth();
  const [bidAmount, setBidAmount] = useState('');
  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [maxAutoBid, setMaxAutoBid] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [placing, setPlacing] = useState(false);

  const tender = mockTenders.find(t => t.id === id);

  // Mock bid history
  const [bidHistory, setBidHistory] = useState([
    { id: '1', bidder: 'Vendor XYZ Pvt Ltd', amount: 42500000000, time: '2 mins ago', isYou: false },
    { id: '2', bidder: 'ABC Construction Co.', amount: 42800000000, time: '5 mins ago', isYou: false },
    { id: '3', bidder: 'You', amount: 43000000000, time: '8 mins ago', isYou: true },
    { id: '4', bidder: 'DEF Infrastructure Ltd', amount: 43200000000, time: '12 mins ago', isYou: false },
    { id: '5', bidder: 'GHI Builders', amount: 43500000000, time: '18 mins ago', isYou: false },
  ]);

  useEffect(() => {
    if (!tender) return;

    const calculateTimeLeft = () => {
      const now = new Date();
      const deadline = new Date(tender.deadline);
      const diff = deadline.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('ENDED');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [tender]);

  if (!tender) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold mb-4">Auction Not Found</h2>
          <Link to="/marketplace">
            <Button>Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentLowestBid = tender.lowestBid || tender.estimatedValue;
  const suggestedBid = currentLowestBid * 0.98; // 2% below current lowest

  const handlePlaceBid = async () => {
    const amount = parseFloat(bidAmount);
    
    if (!amount || amount >= currentLowestBid) {
      toast.error('Your bid must be lower than the current lowest bid (Reverse Auction)');
      return;
    }

    if (amount < tender.estimatedValue * 0.7) {
      toast.error('Bid too low. Must be at least 70% of estimated value');
      return;
    }

    setPlacing(true);

    // Simulate bid placement
    await new Promise(resolve => setTimeout(resolve, 1000));

    setBidHistory(prev => [
      { 
        id: Date.now().toString(), 
        bidder: 'You', 
        amount, 
        time: 'Just now', 
        isYou: true 
      },
      ...prev
    ]);

    toast.success('Bid placed successfully!', {
      description: `Your bid of ₹${(amount / 10000000).toFixed(2)}Cr has been recorded`
    });

    setBidAmount('');
    setPlacing(false);
  };

  const handleQuickBid = (percentage: number) => {
    const amount = currentLowestBid * (percentage / 100);
    setBidAmount(amount.toString());
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link to={`/tender/${tender.id}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Tender Details
            </Button>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="outline">{tender.category}</Badge>
            <Badge className="bg-red-100 text-red-700 animate-pulse">
              <Zap className="mr-1 h-3 w-3" />
              Live Auction
            </Badge>
            <Badge variant="secondary">{tender.auctionType}</Badge>
          </div>

          <h1 className="text-3xl font-bold mb-2">{tender.title}</h1>
          <p className="text-gray-600">{tender.tenderId}</p>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="bg-gradient-to-r from-red-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Timer className="h-6 w-6" />
              <div>
                <p className="text-sm text-red-100">Auction Ends In</p>
                <p className="text-2xl font-bold font-mono">{timeLeft}</p>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <div>
                <p className="text-sm text-red-100">Active Bidders</p>
                <p className="text-xl font-bold">{tender.currentBids || 0}</p>
              </div>
              <div>
                <p className="text-sm text-red-100">Total Bids</p>
                <p className="text-xl font-bold">{bidHistory.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bidding Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Status */}
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Estimated Value</p>
                    <p className="text-2xl font-bold">
                      ₹{(tender.estimatedValue / 10000000).toFixed(2)}Cr
                    </p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <TrendingDown className="h-4 w-4 text-green-600" />
                      <p className="text-sm text-gray-600">Current Lowest Bid</p>
                    </div>
                    <p className="text-2xl font-bold text-green-700">
                      ₹{(currentLowestBid / 10000000).toFixed(2)}Cr
                    </p>
                    <p className="text-xs text-green-600 mt-1">
                      {((1 - currentLowestBid / tender.estimatedValue) * 100).toFixed(1)}% below estimate
                    </p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Your Position</p>
                    <p className="text-2xl font-bold text-blue-700">
                      #{bidHistory.findIndex(b => b.isYou) + 1 || '-'}
                    </p>
                    <p className="text-xs text-blue-600 mt-1">
                      {bidHistory.findIndex(b => b.isYou) === 0 ? 'Leading!' : 'Keep bidding'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bidding Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gavel className="h-5 w-5" />
                  Place Your Bid
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-amber-900 mb-1">Reverse Auction Rules</p>
                      <ul className="text-amber-800 space-y-1">
                        <li>• Your bid must be LOWER than the current lowest bid</li>
                        <li>• Bid cannot be less than 70% of estimated value</li>
                        <li>• Bids are binding and cannot be withdrawn</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bidAmount">Your Bid Amount (₹ Crores)</Label>
                    <div className="relative">
                      <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="bidAmount"
                        type="number"
                        placeholder="Enter bid amount in crores"
                        value={bidAmount ? (parseFloat(bidAmount) / 10000000).toFixed(2) : ''}
                        onChange={(e) => setBidAmount((parseFloat(e.target.value || '0') * 10000000).toString())}
                        className="pl-10 text-lg"
                      />
                    </div>
                    <p className="text-sm text-gray-600">
                      Suggested: ₹{(suggestedBid / 10000000).toFixed(2)}Cr
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickBid(97)}
                    >
                      -3%
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickBid(95)}
                    >
                      -5%
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickBid(92)}
                    >
                      -8%
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuickBid(90)}
                    >
                      -10%
                    </Button>
                  </div>

                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handlePlaceBid}
                    disabled={!bidAmount || placing}
                  >
                    {placing ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Placing Bid...
                      </>
                    ) : (
                      <>
                        <Gavel className="mr-2 h-4 w-4" />
                        Place Bid
                      </>
                    )}
                  </Button>
                </div>

                {/* Auto-Bid Section */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-amber-500" />
                      <Label htmlFor="auto-bid" className="cursor-pointer">Enable Auto-Bid</Label>
                    </div>
                    <Switch
                      id="auto-bid"
                      checked={autoBidEnabled}
                      onCheckedChange={setAutoBidEnabled}
                    />
                  </div>

                  {autoBidEnabled && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-2"
                    >
                      <Label htmlFor="maxAutoBid">Maximum Auto-Bid (₹ Crores)</Label>
                      <Input
                        id="maxAutoBid"
                        type="number"
                        placeholder="Maximum amount you're willing to bid"
                        value={maxAutoBid ? (parseFloat(maxAutoBid) / 10000000).toFixed(2) : ''}
                        onChange={(e) => setMaxAutoBid((parseFloat(e.target.value || '0') * 10000000).toString())}
                      />
                      <p className="text-xs text-gray-600">
                        System will automatically place competitive bids up to this amount
                      </p>
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Bid History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Bid History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  <AnimatePresence>
                    {bidHistory.map((bid, index) => (
                      <motion.div
                        key={bid.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`p-3 rounded-lg ${
                          bid.isYou 
                            ? 'bg-blue-50 border border-blue-200' 
                            : index === 0 
                              ? 'bg-green-50 border border-green-200'
                              : 'bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {index === 0 && (
                              <Trophy className="h-4 w-4 text-green-600" />
                            )}
                            <span className={`text-sm font-medium ${
                              bid.isYou ? 'text-blue-700' : index === 0 ? 'text-green-700' : 'text-gray-700'
                            }`}>
                              {bid.bidder}
                            </span>
                          </div>
                          {bid.isYou && (
                            <Badge variant="secondary" className="text-xs">You</Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold">
                            ₹{(bid.amount / 10000000).toFixed(2)}Cr
                          </span>
                          <span className="text-xs text-gray-600">{bid.time}</span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>

            {/* Auction Info */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle>Auction Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Auction Type</span>
                  <span className="font-medium">{tender.auctionType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Bidders</span>
                  <span className="font-medium">{tender.currentBids}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Start Time</span>
                  <span className="font-medium">
                    {new Date(tender.publishedDate).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">End Time</span>
                  <span className="font-medium">
                    {new Date(tender.deadline).toLocaleDateString('en-IN')}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Bids Placed</span>
                  <span className="font-semibold">
                    {bidHistory.filter(b => b.isYou).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Rank</span>
                  <span className="font-semibold">
                    #{bidHistory.findIndex(b => b.isYou) + 1 || '-'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Status</span>
                  {bidHistory.findIndex(b => b.isYou) === 0 ? (
                    <Badge className="bg-green-100 text-green-700 gap-1">
                      <CheckCircle2 className="h-3 w-3" />
                      Leading
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Not Leading</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
