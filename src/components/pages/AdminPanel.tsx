import { useState } from 'react';
import Navbar from '../layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Shield,
  FileText,
  Users,
  IndianRupee,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  Search,
  Filter
} from 'lucide-react';
import { mockTenders } from '../../lib/mockData';
import { toast } from 'sonner';

export default function AdminPanel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const stats = [
    {
      title: 'Total Tenders',
      value: '1,247',
      change: '+12% vs last month',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Active Users',
      value: '45,892',
      change: '+8% vs last month',
      icon: Users,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Total Value',
      value: '₹2.4T',
      change: '+15% vs last month',
      icon: IndianRupee,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Success Rate',
      value: '94%',
      change: '+2% vs last month',
      icon: TrendingUp,
      color: 'from-amber-500 to-amber-600',
    },
  ];

  const revenueData = [
    { month: 'Aug', revenue: 125000 },
    { month: 'Sep', revenue: 145000 },
    { month: 'Oct', revenue: 138000 },
    { month: 'Nov', revenue: 165000 },
    { month: 'Dec', revenue: 152000 },
    { month: 'Jan', revenue: 189000 },
  ];

  const categoryData = [
    { name: 'Infrastructure', value: 35, color: '#3b82f6' },
    { name: 'IT & Technology', value: 25, color: '#8b5cf6' },
    { name: 'Healthcare', value: 20, color: '#10b981' },
    { name: 'Energy', value: 15, color: '#f59e0b' },
    { name: 'Others', value: 5, color: '#6b7280' },
  ];

  const kycPendingUsers = [
    { id: '1', name: 'Rajesh Kumar', company: 'ABC Pvt Ltd', email: 'rajesh@abc.com', submitted: '2 days ago' },
    { id: '2', name: 'Priya Sharma', company: 'XYZ Construction', email: 'priya@xyz.com', submitted: '1 day ago' },
    { id: '3', name: 'Amit Patel', company: 'DEF Builders', email: 'amit@def.com', submitted: '3 hours ago' },
  ];

  const handleApproveTender = (tenderId: string) => {
    toast.success(`Tender ${tenderId} approved successfully`);
  };

  const handleRejectTender = (tenderId: string) => {
    toast.error(`Tender ${tenderId} rejected`);
  };

  const handleApproveKYC = (userId: string, name: string) => {
    toast.success(`KYC approved for ${name}`);
  };

  const handleRejectKYC = (userId: string, name: string) => {
    toast.error(`KYC rejected for ${name}`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-gradient-to-br from-blue-600 to-purple-700">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Admin Panel</h1>
              <p className="text-gray-600">Platform management and analytics</p>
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
              <Card key={stat.title} className="overflow-hidden">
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
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Revenue Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Revenue (₹)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Tender Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="tenders" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="tenders">Tenders</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="kyc">KYC Approvals</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Tenders Management */}
          <TabsContent value="tenders">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Tender Management</CardTitle>
                  <Button>
                    <FileText className="mr-2 h-4 w-4" />
                    Create New Tender
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* Filters */}
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search tenders..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Tenders Table */}
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tender ID</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Value</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Bids</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockTenders.slice(0, 5).map((tender) => (
                        <TableRow key={tender.id}>
                          <TableCell className="font-medium">{tender.tenderId}</TableCell>
                          <TableCell className="max-w-xs truncate">{tender.title}</TableCell>
                          <TableCell className="text-sm text-gray-600">{tender.department}</TableCell>
                          <TableCell>₹{(tender.estimatedValue / 10000000).toFixed(1)}Cr</TableCell>
                          <TableCell>
                            <Badge className={
                              tender.status === 'Active' ? 'bg-green-100 text-green-700' :
                              tender.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                            }>
                              {tender.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{tender.currentBids || 0}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleApproveTender(tender.tenderId)}
                              >
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => handleRejectTender(tender.tenderId)}
                              >
                                <XCircle className="h-4 w-4 text-red-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { name: 'Rajesh Kumar', email: 'rajesh@abc.com', company: 'ABC Pvt Ltd', role: 'Vendor', status: 'Active', joined: 'Jan 2024' },
                        { name: 'Priya Sharma', email: 'priya@xyz.com', company: 'XYZ Construction', role: 'Vendor', status: 'Active', joined: 'Dec 2023' },
                        { name: 'Amit Patel', email: 'amit@def.com', company: 'DEF Builders', role: 'Vendor', status: 'Pending', joined: 'Feb 2024' },
                      ].map((user, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.company}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{user.role}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              user.status === 'Active' ? 'bg-green-100 text-green-700' :
                              'bg-yellow-100 text-yellow-700'
                            }>
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.joined}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Approvals */}
          <TabsContent value="kyc">
            <Card>
              <CardHeader>
                <CardTitle>Pending KYC Verifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {kycPendingUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="font-semibold text-blue-700">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.company}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 ml-13">
                          <span>{user.email}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Submitted {user.submitted}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Download className="mr-2 h-4 w-4" />
                          Documents
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleApproveKYC(user.id, user.name)}
                        >
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleRejectKYC(user.id, user.name)}
                        >
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Platform Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Revenue</span>
                    <span className="text-xl font-bold">₹18.9L</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Avg Tender Value</span>
                    <span className="text-xl font-bold">₹1.92Cr</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="text-xl font-bold">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">User Retention</span>
                    <span className="text-xl font-bold">76%</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { action: 'New tender published', time: '5 mins ago' },
                      { action: 'User KYC approved', time: '12 mins ago' },
                      { action: 'Tender awarded', time: '1 hour ago' },
                      { action: 'New vendor registered', time: '2 hours ago' },
                    ].map((activity, index) => (
                      <div key={index} className="flex justify-between items-center pb-3 border-b last:border-0">
                        <span className="text-sm">{activity.action}</span>
                        <span className="text-xs text-gray-600">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
