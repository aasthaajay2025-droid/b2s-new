import { useState, useEffect } from 'react';
import { FileText, LogOut, TrendingUp, Clock, Award, Users, Zap, ChevronRight, CheckCircle } from 'lucide-react';
import { User } from '../App';
import { mockTenders, mockBids } from '../lib/mockData';

interface LiveAuctionProps {
  tenderId: string | null;
  user: User | null;
  onNavigate: (page: string, tenderId?: string) => void;
  onLogout: () => void;
}

interface BidEntry {
  id: string;
  userName: string;
  amount: number;
  timestamp: Date;
  isYours: boolean;
}

export function LiveAuction({ tenderId, user, onNavigate, onLogout }: LiveAuctionProps) {
  const [bidAmount, setBidAmount] = useState('');
  const [autoBidEnabled, setAutoBidEnabled] = useState(false);
  const [autoBidLimit, setAutoBidLimit] = useState('');
  const [bids, setBids] = useState<BidEntry[]>([]);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const tender = mockTenders.find(t => t.id === tenderId);

  useEffect(() => {
    if (!tender) return;

    // Initialize bids
    const initialBids: BidEntry[] = [
      {
        id: 'bid-1',
        userName: 'Larsen & Toubro Ltd',
        amount: tender.estimatedValue * 0.99,
        timestamp: new Date(Date.now() - 120000),
        isYours: false
      },
      {
        id: 'bid-2',
        userName: 'Reliance Infrastructure',
        amount: tender.estimatedValue * 0.985,
        timestamp: new Date(Date.now() - 60000),
        isYours: false
      },
      {
        id: 'bid-3',
        userName: user?.company || 'You',
        amount: tender.currentBid || tender.estimatedValue * 0.98,
        timestamp: new Date(Date.now() - 30000),
        isYours: true
      }
    ];
    setBids(initialBids);

    // Countdown timer
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const deadline = tender.deadline.getTime();
      const distance = deadline - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [tender, user]);

  if (!tender || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {!user ? 'Please login to access auctions' : 'Tender Not Found'}
          </h2>
          <button
            onClick={() => onNavigate(!user ? 'login' : 'marketplace')}
            className="text-blue-600 hover:text-blue-700"
          >
            ← {!user ? 'Go to Login' : 'Back to Marketplace'}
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

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  const handlePlaceBid = () => {
    if (!bidAmount) return;

    const amount = parseInt(bidAmount);
    const currentHighest = bids[0]?.amount || 0;

    if (amount <= currentHighest) {
      alert('Your bid must be higher than the current highest bid');
      return;
    }

    const newBid: BidEntry = {
      id: 'bid-' + Date.now(),
      userName: user.company || user.name,
      amount: amount,
      timestamp: new Date(),
      isYours: true
    };

    setBids([newBid, ...bids]);
    setBidAmount('');

    // Show success toast (in a real app)
    alert('Bid placed successfully!');
  };

  const currentHighestBid = bids[0]?.amount || tender.currentBid || tender.estimatedValue;
  const yourHighestBid = bids.find(b => b.isYours)?.amount || 0;
  const isLeading = bids[0]?.isYours;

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
              
              <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                <span>Live Auction</span>
                <ChevronRight className="w-4 h-4" />
                <span className="text-gray-900 font-medium">{tender.id}</span>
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

      {/* Live Auction Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span className="font-bold">LIVE AUCTION IN PROGRESS</span>
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('tender-detail', tender.id)}
          className="text-gray-600 hover:text-gray-900 flex items-center gap-2 mb-6"
        >
          ← Back to Tender Details
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Auction Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tender Info */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{tender.title}</h1>
                  <p className="text-gray-600">{tender.department}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                  isLeading ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                }`}>
                  {isLeading ? 'You are Leading' : 'Outbid'}
                </span>
              </div>

              {/* Countdown Timer */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                <div className="text-center mb-4">
                  <div className="text-sm text-gray-600 mb-2">Auction Closes In</div>
                  <div className="flex items-center justify-center gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{timeLeft.days}</div>
                      <div className="text-xs text-gray-600">Days</div>
                    </div>
                    <div className="text-2xl text-gray-400">:</div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{String(timeLeft.hours).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-600">Hours</div>
                    </div>
                    <div className="text-2xl text-gray-400">:</div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{String(timeLeft.minutes).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-600">Minutes</div>
                    </div>
                    <div className="text-2xl text-gray-400">:</div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">{String(timeLeft.seconds).padStart(2, '0')}</div>
                      <div className="text-xs text-gray-600">Seconds</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Current Bid Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-sm font-medium">Current Highest</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{formatCurrency(currentHighestBid)}</div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center gap-2 text-green-600 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">Your Highest</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{formatCurrency(yourHighestBid)}</div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center gap-2 text-orange-600 mb-2">
                  <Users className="w-5 h-5" />
                  <span className="text-sm font-medium">Total Bids</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{bids.length}</div>
              </div>
            </div>

            {/* Bid History */}
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Bid History</h2>
              </div>
              <div className="p-6">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {bids.map((bid, index) => (
                    <div
                      key={bid.id}
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        bid.isYours ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          index === 0 ? 'bg-yellow-500' : bid.isYours ? 'bg-green-500' : 'bg-gray-400'
                        }`}>
                          <span className="text-white font-bold">#{index + 1}</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {bid.userName} {bid.isYours && '(You)'}
                          </div>
                          <div className="text-xs text-gray-500">{formatTime(bid.timestamp)}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-gray-900">{formatCurrency(bid.amount)}</div>
                        {index === 0 && (
                          <div className="text-xs text-yellow-600 font-medium">Leading Bid</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bidding Sidebar */}
          <div className="space-y-6">
            {/* Place Bid */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Place Your Bid</h2>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bid Amount (₹)
                </label>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder={(currentHighestBid + 1000000).toString()}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="mt-2 text-xs text-gray-500">
                  Minimum bid: {formatCurrency(currentHighestBid + 1000000)}
                </div>
              </div>

              <button
                onClick={handlePlaceBid}
                disabled={!bidAmount || parseInt(bidAmount) <= currentHighestBid}
                className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed mb-4"
              >
                <Zap className="w-5 h-5" />
                Place Bid
              </button>

              {/* Quick Bid Buttons */}
              <div className="grid grid-cols-3 gap-2 mb-6">
                <button
                  onClick={() => setBidAmount((currentHighestBid + 1000000).toString())}
                  className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  +10L
                </button>
                <button
                  onClick={() => setBidAmount((currentHighestBid + 5000000).toString())}
                  className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  +50L
                </button>
                <button
                  onClick={() => setBidAmount((currentHighestBid + 10000000).toString())}
                  className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  +1Cr
                </button>
              </div>

              {/* Auto-Bid */}
              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-gray-900">Auto-Bid</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoBidEnabled}
                      onChange={(e) => setAutoBidEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {autoBidEnabled && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Auto-Bid Limit (₹)
                    </label>
                    <input
                      type="number"
                      value={autoBidLimit}
                      onChange={(e) => setAutoBidLimit(e.target.value)}
                      placeholder="500000000"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <div className="mt-2 text-xs text-gray-500">
                      System will automatically bid up to this amount
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Auction Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 mb-3">Auction Rules</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Bids can be placed until deadline</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Each bid must be higher than current highest</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Winning bid is binding contract</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Anti-sniping: 5 min extension on last-minute bids</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
