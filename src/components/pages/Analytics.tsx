import { useState } from 'react';
import Navbar from '../layout/Navbar';
import { useAuth } from '../../App';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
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
  AreaChart,
  Area,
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
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  DollarSign,
  Award,
  Target,
  BarChart3
} from 'lucide-react';
import { mockAnalyticsData } from '../../lib/mockData';
import { motion } from 'motion/react';

export default function Analytics() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('6months');

  if (!user) return null;

  const kpis = [
    {
      title: 'Total Spent',
      value: '₹21.45L',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Tenders Won',
      value: '9',
      change: '+3 this month',
      trend: 'up',
      icon: Award,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Win Rate',
      value: '37.5%',
      change: '+5% vs avg',
      trend: 'up',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Avg Bid Savings',
      value: '6.2%',
      change: 'Below estimate',
      trend: 'up',
      icon: TrendingDown,
      color: 'from-amber-500 to-amber-600',
    },
  ];

  const categoryColors = {
    Infrastructure: '#3b82f6',
    'IT & Technology': '#8b5cf6',
    Healthcare: '#10b981',
    Energy: '#f59e0b',
    Environment: '#6b7280',
  };

  const winRateData = [
    { month: 'Aug', won: 5, lost: 7 },
    { month: 'Sep', won: 7, lost: 8 },
    { month: 'Oct', won: 4, lost: 6 },
    { month: 'Nov', won: 8, lost: 10 },
    { month: 'Dec', won: 6, lost: 8 },
    { month: 'Jan', won: 9, lost: 11 },
  ];

  const performanceData = [
    { category: 'Infrastructure', won: 4, participated: 12, rate: 33 },
    { category: 'IT & Tech', won: 3, participated: 8, rate: 38 },
    { category: 'Healthcare', won: 2, participated: 5, rate: 40 },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Analytics & Reports</h1>
              <p className="text-gray-600">Track your performance and insights</p>
            </div>
            
            <div className="flex items-center gap-3">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">Last Month</SelectItem>
                  <SelectItem value="3months">Last 3 Months</SelectItem>
                  <SelectItem value="6months">Last 6 Months</SelectItem>
                  <SelectItem value="1year">Last Year</SelectItem>
                </SelectContent>
              </Select>
              <Button>
                <Download className="mr-2 h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-br ${kpi.color}`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <Badge variant={kpi.trend === 'up' ? 'default' : 'secondary'} className="gap-1">
                        {kpi.trend === 'up' ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {kpi.change}
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{kpi.value}</h3>
                    <p className="text-sm text-gray-600">{kpi.title}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Main Charts */}
        <Tabs defaultValue="spending" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="spending">Spending</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="comparison">Comparison</TabsTrigger>
          </TabsList>

          {/* Spending Analysis */}
          <TabsContent value="spending" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Spending Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={mockAnalyticsData.spendingOverTime}>
                    <defs>
                      <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                    <Area 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#3b82f6" 
                      fillOpacity={1}
                      fill="url(#colorAmount)"
                      name="Amount Spent (₹)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b">
                      <span className="text-gray-600">Average Monthly Spend</span>
                      <span className="text-xl font-bold">₹3.57L</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b">
                      <span className="text-gray-600">Highest Month</span>
                      <span className="text-xl font-bold">₹5.20L</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b">
                      <span className="text-gray-600">Lowest Month</span>
                      <span className="text-xl font-bold">₹2.50L</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Total (6 months)</span>
                      <span className="text-xl font-bold text-blue-600">₹21.45L</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle>Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-100">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Increasing Trend</p>
                      <p className="text-xs text-gray-600">Your spending has increased by 12% in the last quarter</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-green-100">
                      <Award className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">High ROI</p>
                      <p className="text-xs text-gray-600">37.5% win rate shows efficient tender selection</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-purple-100">
                      <Target className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Optimal Bidding</p>
                      <p className="text-xs text-gray-600">Average 6.2% below estimated values</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Analysis */}
          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tenders Won vs Participated</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={mockAnalyticsData.tendersActivity}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="purchased" fill="#3b82f6" name="Purchased" />
                    <Bar dataKey="won" fill="#10b981" name="Won" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Win Rate Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={winRateData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="won" stroke="#10b981" strokeWidth={2} name="Won" />
                      <Line type="monotone" dataKey="lost" stroke="#ef4444" strokeWidth={2} name="Lost" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceData.map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">{item.category}</span>
                          <span className="text-sm text-gray-600">
                            {item.won}/{item.participated} ({item.rate}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                            style={{ width: `${item.rate}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Category Analysis */}
          <TabsContent value="categories" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Spending by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                      <Pie
                        data={mockAnalyticsData.categoryDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, value }) => `${category} ${value}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {mockAnalyticsData.categoryDistribution.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={categoryColors[entry.category as keyof typeof categoryColors] || '#6b7280'} 
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockAnalyticsData.categoryDistribution.map((cat, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div 
                            className="h-4 w-4 rounded"
                            style={{ backgroundColor: categoryColors[cat.category as keyof typeof categoryColors] || '#6b7280' }}
                          ></div>
                          <div>
                            <p className="font-medium">{cat.category}</p>
                            <p className="text-sm text-gray-600">{cat.count} tenders</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold">{cat.value}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { category: 'Healthcare', rate: 40, tenders: 5, color: 'from-green-500 to-green-600' },
                    { category: 'IT & Technology', rate: 38, tenders: 8, color: 'from-purple-500 to-purple-600' },
                    { category: 'Infrastructure', rate: 33, tenders: 12, color: 'from-blue-500 to-blue-600' },
                  ].map((item, index) => (
                    <div key={index} className={`p-6 rounded-lg bg-gradient-to-br ${item.color} text-white`}>
                      <p className="text-sm opacity-90 mb-2">{item.category}</p>
                      <p className="text-3xl font-bold mb-2">{item.rate}%</p>
                      <p className="text-sm opacity-90">Win rate • {item.tenders} tenders</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Comparison */}
          <TabsContent value="comparison" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Platform Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Your Win Rate</p>
                      <p className="text-4xl font-bold text-blue-600 mb-1">37.5%</p>
                      <Badge className="bg-green-100 text-green-700">
                        +5% vs Platform Avg
                      </Badge>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Your Avg Bid</p>
                      <p className="text-4xl font-bold text-purple-600 mb-1">93.8%</p>
                      <Badge className="bg-green-100 text-green-700">
                        Better than 68% vendors
                      </Badge>
                    </div>
                    <div className="text-center p-6 bg-amber-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">Response Time</p>
                      <p className="text-4xl font-bold text-amber-600 mb-1">2.4h</p>
                      <Badge className="bg-green-100 text-green-700">
                        Faster than average
                      </Badge>
                    </div>
                  </div>

                  <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-4">Benchmarking</h3>
                      <div className="space-y-4">
                        {[
                          { metric: 'Win Rate', yours: 37.5, average: 32.5, top10: 48 },
                          { metric: 'Bid Competitiveness', yours: 93.8, average: 95.2, top10: 91.5 },
                          { metric: 'Tender Participation', yours: 24, average: 18, top10: 35 },
                        ].map((item, index) => (
                          <div key={index}>
                            <div className="flex justify-between mb-2 text-sm">
                              <span>{item.metric}</span>
                              <span className="font-medium">You: {item.yours}{item.metric === 'Tender Participation' ? '' : '%'}</span>
                            </div>
                            <div className="relative h-2 bg-gray-200 rounded-full">
                              <div 
                                className="absolute h-2 bg-blue-500 rounded-full"
                                style={{ width: `${(item.yours / Math.max(item.yours, item.average, item.top10)) * 100}%` }}
                              ></div>
                              <div 
                                className="absolute h-2 border-l-2 border-gray-400"
                                style={{ left: `${(item.average / Math.max(item.yours, item.average, item.top10)) * 100}%` }}
                                title={`Platform Avg: ${item.average}${item.metric === 'Tender Participation' ? '' : '%'}`}
                              ></div>
                            </div>
                            <div className="flex justify-between mt-1 text-xs text-gray-600">
                              <span>Platform: {item.average}{item.metric === 'Tender Participation' ? '' : '%'}</span>
                              <span>Top 10%: {item.top10}{item.metric === 'Tender Participation' ? '' : '%'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
