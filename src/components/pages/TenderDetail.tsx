import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../App';
import Navbar from '../layout/Navbar';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import {
  Calendar,
  MapPin,
  Building2,
  IndianRupee,
  FileText,
  Download,
  Clock,
  Users,
  TrendingDown,
  Trophy,
  ShoppingCart,
  Gavel,
  AlertCircle,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import { mockTenders } from '../../lib/mockData';
import { toast } from 'sonner';

export default function TenderDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [purchaseDialogOpen, setPurchaseDialogOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');
  const [purchasing, setPurchasing] = useState(false);

  const tender = mockTenders.find(t => t.id === id);

  useEffect(() => {
    if (!tender) return;

    const calculateTimeLeft = () => {
      const now = new Date();
      const deadline = new Date(tender.deadline);
      const diff = deadline.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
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
          <h2 className="text-2xl font-bold mb-4">Tender Not Found</h2>
          <Link to="/marketplace">
            <Button>Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handlePurchase = async () => {
    if (!user) {
      toast.error('Please login to purchase tender documents');
      navigate('/login');
      return;
    }

    setPurchasing(true);

    // Simulate purchase
    await new Promise(resolve => setTimeout(resolve, 1500));

    setPurchasing(false);
    setPurchaseDialogOpen(false);
    toast.success('Tender documents purchased successfully! You can now participate in the auction.');
    
    // Navigate to auction page
    setTimeout(() => {
      navigate(`/auction/${tender.id}`);
    }, 1000);
  };

  const deadlineProgress = () => {
    const now = new Date();
    const published = new Date(tender.publishedDate);
    const deadline = new Date(tender.deadline);
    const total = deadline.getTime() - published.getTime();
    const elapsed = now.getTime() - published.getTime();
    return Math.min((elapsed / total) * 100, 100);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link to="/marketplace">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Marketplace
            </Button>
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="outline">{tender.category}</Badge>
                <Badge className={tender.status === 'Active' ? 'bg-green-100 text-green-700' : ''}>
                  {tender.status}
                </Badge>
                <Badge variant="secondary">{tender.auctionType}</Badge>
                {tender.redeemableWithPoints && (
                  <Badge className="gap-1">
                    <Trophy className="h-3 w-3" />
                    {tender.pointsCost} points
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl font-bold mb-2">{tender.title}</h1>
              <p className="text-gray-600 mb-4">{tender.tenderId}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-gray-400" />
                  <span>{tender.department}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{tender.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span>{tender.currentBids || 0} Active Bidders</span>
                </div>
              </div>
            </div>

            {/* Purchase Card */}
            <Card className="lg:min-w-[320px]">
              <CardContent className="p-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Estimated Value</p>
                  <p className="text-2xl font-bold">
                    ₹{(tender.estimatedValue / 10000000).toFixed(2)} Cr
                  </p>
                </div>

                <Separator className="my-4" />

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Document Purchase Cost</p>
                  <p className="text-3xl font-bold text-blue-600">
                    ₹{tender.purchaseCost.toLocaleString('en-IN')}
                  </p>
                  <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <Trophy className="h-3 w-3" />
                    Earn {tender.pointsEarned} reward points
                  </p>
                </div>

                <Button 
                  className="w-full mb-3" 
                  size="lg"
                  onClick={() => setPurchaseDialogOpen(true)}
                  disabled={tender.status !== 'Active'}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Purchase Tender
                </Button>

                {tender.currentBids && tender.currentBids > 0 && (
                  <div className="bg-blue-50 rounded-lg p-3 text-sm">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-600">Current Lowest Bid:</span>
                      <span className="font-semibold">
                        ₹{tender.lowestBid ? (tender.lowestBid / 10000000).toFixed(2) : '0'} Cr
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <TrendingDown className="h-3 w-3" />
                      <span className="text-xs">
                        {((1 - (tender.lowestBid || 0) / tender.estimatedValue) * 100).toFixed(1)}% below estimate
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Deadline Countdown */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-amber-600" />
              <div>
                <p className="text-sm text-gray-600">Deadline</p>
                <p className="font-semibold">
                  {new Date(tender.deadline).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>

            <div className="flex-1 max-w-md">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Time Remaining</span>
                <span className="text-lg font-bold text-amber-600">{timeLeft}</span>
              </div>
              <Progress value={deadlineProgress()} className="h-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tender Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{tender.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Tender ID</p>
                    <p className="font-semibold">{tender.tenderId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Issuing Department</p>
                    <p className="font-semibold">{tender.department}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Category</p>
                    <p className="font-semibold">{tender.category}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Location</p>
                    <p className="font-semibold">{tender.location}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Auction Type</p>
                    <p className="font-semibold">{tender.auctionType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Published Date</p>
                    <p className="font-semibold">
                      {new Date(tender.publishedDate).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Financial Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                    <span className="text-gray-600">Estimated Contract Value</span>
                    <span className="text-xl font-bold">
                      ₹{(tender.estimatedValue / 10000000).toFixed(2)} Cr
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                    <span className="text-gray-600">Document Fee</span>
                    <span className="text-xl font-bold">
                      ₹{tender.purchaseCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {tender.lowestBid && (
                    <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                      <span className="text-gray-600">Current Lowest Bid</span>
                      <span className="text-xl font-bold text-green-700">
                        ₹{(tender.lowestBid / 10000000).toFixed(2)} Cr
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Tender Documents</CardTitle>
              </CardHeader>
              <CardContent>
                {!user ? (
                  <div className="text-center py-8">
                    <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">
                      Please purchase tender documents to access files
                    </p>
                    <Button onClick={() => setPurchaseDialogOpen(true)}>
                      Purchase Now
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tender.documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-blue-600" />
                          <span className="font-medium">{doc}</span>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline">
            <Card>
              <CardHeader>
                <CardTitle>Auction Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="w-px flex-1 bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <p className="font-semibold mb-1">Published</p>
                      <p className="text-sm text-gray-600">
                        {new Date(tender.publishedDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <Clock className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="w-px flex-1 bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <p className="font-semibold mb-1">Bidding Period</p>
                      <p className="text-sm text-gray-600">Active until deadline</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
                        <Calendar className="h-5 w-5 text-gray-600" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Submission Deadline</p>
                      <p className="text-sm text-gray-600">
                        {new Date(tender.deadline).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Purchase Dialog */}
      <Dialog open={purchaseDialogOpen} onOpenChange={setPurchaseDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Purchase Tender Documents</DialogTitle>
            <DialogDescription>
              Review the details before purchasing
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Tender ID:</span>
              <span className="font-semibold">{tender.tenderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Document Fee:</span>
              <span className="font-semibold">₹{tender.purchaseCost.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Reward Points:</span>
              <span className="font-semibold text-green-600">+{tender.pointsEarned} points</span>
            </div>

            <Separator />

            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Amount:</span>
              <span className="text-2xl font-bold text-blue-600">
                ₹{tender.purchaseCost.toLocaleString('en-IN')}
              </span>
            </div>

            {tender.redeemableWithPoints && (
              <div className="bg-amber-50 p-3 rounded-lg">
                <p className="text-sm text-amber-800">
                  <Trophy className="inline h-4 w-4 mr-1" />
                  Or redeem with <span className="font-semibold">{tender.pointsCost} points</span>
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setPurchaseDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handlePurchase} disabled={purchasing}>
              {purchasing ? (
                <>
                  <Clock className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Confirm Purchase
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
