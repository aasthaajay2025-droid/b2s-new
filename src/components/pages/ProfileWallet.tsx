import { useState } from 'react';
import Navbar from '../layout/Navbar';
import { useAuth } from '../../App';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '../ui/dialog';
import {
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Wallet,
  Plus,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  IndianRupee,
  Calendar,
  FileText,
  Edit
} from 'lucide-react';
import { mockTransactions } from '../../lib/mockData';
import { toast } from 'sonner';
import { Separator } from '../ui/separator';

export default function ProfileWallet() {
  const { user, updateUser } = useAuth();
  const [addMoneyDialog, setAddMoneyDialog] = useState(false);
  const [withdrawDialog, setWithdrawDialog] = useState(false);
  const [amount, setAmount] = useState('');
  const [editMode, setEditMode] = useState(false);

  if (!user) return null;

  const handleAddMoney = () => {
    const value = parseFloat(amount);
    if (value && value > 0) {
      updateUser({ walletBalance: user.walletBalance + value });
      toast.success(`₹${value.toLocaleString('en-IN')} added to your wallet`);
      setAddMoneyDialog(false);
      setAmount('');
    }
  };

  const handleWithdraw = () => {
    const value = parseFloat(amount);
    if (value && value > 0 && value <= user.walletBalance) {
      updateUser({ walletBalance: user.walletBalance - value });
      toast.success(`₹${value.toLocaleString('en-IN')} withdrawn from your wallet`);
      setWithdrawDialog(false);
      setAmount('');
    } else {
      toast.error('Insufficient balance');
    }
  };

  const walletTransactions = [
    {
      id: '1',
      type: 'credit',
      description: 'Wallet top-up',
      amount: 200000,
      date: '2026-02-01T10:30:00',
      status: 'completed',
    },
    {
      id: '2',
      type: 'debit',
      description: 'Tender purchase - NHAI/2026/HW/001',
      amount: 50000,
      date: '2026-02-01T14:30:00',
      status: 'completed',
    },
    {
      id: '3',
      type: 'credit',
      description: 'Refund - Cancelled tender',
      amount: 20000,
      date: '2026-01-28T09:15:00',
      status: 'completed',
    },
    {
      id: '4',
      type: 'debit',
      description: 'Tender purchase - EDU/2026/IT/045',
      amount: 15000,
      date: '2026-01-25T16:20:00',
      status: 'completed',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Profile & Wallet</h1>
          <p className="text-gray-600">Manage your account and wallet</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Info */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Personal Information</CardTitle>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setEditMode(!editMode)}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      {editMode ? 'Cancel' : 'Edit'}
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        {editMode ? (
                          <Input id="name" defaultValue={user.name} />
                        ) : (
                          <div className="flex items-center gap-2 text-gray-700">
                            <User className="h-4 w-4 text-gray-400" />
                            <span>{user.name}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        {editMode ? (
                          <Input id="email" type="email" defaultValue={user.email} />
                        ) : (
                          <div className="flex items-center gap-2 text-gray-700">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span>{user.email}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="company">Company Name</Label>
                        {editMode ? (
                          <Input id="company" defaultValue={user.company} />
                        ) : (
                          <div className="flex items-center gap-2 text-gray-700">
                            <Building2 className="h-4 w-4 text-gray-400" />
                            <span>{user.company}</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        {editMode ? (
                          <Input id="phone" defaultValue="+91 9876543210" />
                        ) : (
                          <div className="flex items-center gap-2 text-gray-700">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span>+91 9876543210</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address">Registered Address</Label>
                        {editMode ? (
                          <Input id="address" defaultValue="123, Business Tower, Connaught Place, New Delhi - 110001" />
                        ) : (
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <span>123, Business Tower, Connaught Place, New Delhi - 110001</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {editMode && (
                      <div className="flex gap-2 pt-4">
                        <Button onClick={() => {
                          toast.success('Profile updated successfully');
                          setEditMode(false);
                        }}>
                          Save Changes
                        </Button>
                        <Button variant="outline" onClick={() => setEditMode(false)}>
                          Cancel
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Business Details */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Business Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm text-gray-600">GST Number</Label>
                        <p className="font-medium mt-1">22AAAAA0000A1Z5</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">PAN Number</Label>
                        <p className="font-medium mt-1">ABCDE1234F</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Company Type</Label>
                        <p className="font-medium mt-1">Private Limited</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">Year Established</Label>
                        <p className="font-medium mt-1">2015</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Verification Status */}
                <Card>
                  <CardHeader>
                    <CardTitle>Verification Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email</span>
                      <Badge className="bg-green-100 text-green-700 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Phone</span>
                      <Badge className="bg-green-100 text-green-700 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">KYC</span>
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
                    <div className="flex items-center justify-between">
                      <span className="text-sm">GST</span>
                      <Badge className="bg-green-100 text-green-700 gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Stats */}
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                  <CardHeader>
                    <CardTitle>Account Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Member Since</span>
                      <span className="font-medium">Jan 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Tenders</span>
                      <span className="font-medium">24</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Success Rate</span>
                      <span className="font-medium text-green-600">37.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current Tier</span>
                      <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white">
                        {user.tier}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet" className="space-y-6">
            {/* Wallet Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Wallet className="h-5 w-5" />
                    <span className="text-sm opacity-90">Wallet Balance</span>
                  </div>
                  <p className="text-3xl font-bold mb-4">
                    ₹{user.walletBalance.toLocaleString('en-IN')}
                  </p>
                  <div className="flex gap-2">
                    <Dialog open={addMoneyDialog} onOpenChange={setAddMoneyDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="secondary">
                          <Plus className="mr-1 h-4 w-4" />
                          Add Money
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Money to Wallet</DialogTitle>
                          <DialogDescription>
                            Enter the amount you want to add
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="amount">Amount (₹)</Label>
                            <Input
                              id="amount"
                              type="number"
                              placeholder="Enter amount"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                            />
                          </div>
                          <div className="flex gap-2">
                            {[1000, 5000, 10000, 50000].map((val) => (
                              <Button
                                key={val}
                                variant="outline"
                                size="sm"
                                onClick={() => setAmount(val.toString())}
                              >
                                ₹{(val / 1000).toFixed(0)}K
                              </Button>
                            ))}
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setAddMoneyDialog(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleAddMoney}>
                            <CreditCard className="mr-2 h-4 w-4" />
                            Add Money
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={withdrawDialog} onOpenChange={setWithdrawDialog}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="secondary">
                          <Download className="mr-1 h-4 w-4" />
                          Withdraw
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Withdraw from Wallet</DialogTitle>
                          <DialogDescription>
                            Enter the amount you want to withdraw
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="withdraw-amount">Amount (₹)</Label>
                            <Input
                              id="withdraw-amount"
                              type="number"
                              placeholder="Enter amount"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                            />
                          </div>
                          <p className="text-sm text-gray-600">
                            Available Balance: ₹{user.walletBalance.toLocaleString('en-IN')}
                          </p>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setWithdrawDialog(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleWithdraw}>
                            Withdraw Money
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4 text-green-600">
                    <ArrowDownLeft className="h-5 w-5" />
                    <span className="text-sm">Total Credited</span>
                  </div>
                  <p className="text-3xl font-bold mb-2">₹2,20,000</p>
                  <p className="text-xs text-gray-600">This month: ₹2,00,000</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4 text-red-600">
                    <ArrowUpRight className="h-5 w-5" />
                    <span className="text-sm">Total Debited</span>
                  </div>
                  <p className="text-3xl font-bold mb-2">₹65,000</p>
                  <p className="text-xs text-gray-600">This month: ₹65,000</p>
                </CardContent>
              </Card>
            </div>

            {/* Transaction History */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Transaction History</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {walletTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between pb-4 border-b last:border-0">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${
                          transaction.type === 'credit' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          {transaction.type === 'credit' ? (
                            <ArrowDownLeft className="h-4 w-4 text-green-600" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(transaction.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${
                          transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                        </p>
                        <Badge variant="secondary" className="mt-1">
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Documents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Company Registration Certificate', verified: true, date: 'Jan 15, 2024' },
                    { name: 'GST Certificate', verified: true, date: 'Jan 15, 2024' },
                    { name: 'PAN Card', verified: true, date: 'Jan 15, 2024' },
                    { name: 'Bank Account Details', verified: true, date: 'Jan 15, 2024' },
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-gray-600">Uploaded on {doc.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {doc.verified ? (
                          <Badge className="bg-green-100 text-green-700 gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            Verified
                          </Badge>
                        ) : (
                          <Badge variant="secondary">Pending</Badge>
                        )}
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
