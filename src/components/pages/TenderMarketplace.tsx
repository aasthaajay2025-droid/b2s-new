import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Search,
  SlidersHorizontal,
  MapPin,
  Calendar,
  IndianRupee,
  TrendingUp,
  Clock,
  Users,
  Filter,
  X,
  ArrowRight,
  Trophy
} from 'lucide-react';
import { mockTenders, type Tender } from '../../lib/mockData';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Slider } from '../ui/slider';
import { Checkbox } from '../ui/checkbox';
import { Label } from '../ui/label';

export default function TenderMarketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [showPointsOnly, setShowPointsOnly] = useState(false);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const categories = ['All Categories', 'Infrastructure', 'IT & Technology', 'Healthcare', 'Energy', 'Environment'];
  const locations = ['Pan India', 'Delhi', 'Maharashtra', 'Karnataka', 'Rajasthan', 'Uttar Pradesh'];
  const statuses = ['All Status', 'Active', 'Upcoming', 'Closing Soon'];

  const filteredTenders = mockTenders.filter(tender => {
    const matchesSearch = searchQuery === '' || 
      tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tender.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
      tender.category.toLowerCase() === selectedCategory.toLowerCase();
    
    const matchesStatus = selectedStatus === 'all' || 
      tender.status.toLowerCase() === selectedStatus.toLowerCase();
    
    const matchesPrice = tender.purchaseCost >= priceRange[0] && 
      tender.purchaseCost <= priceRange[1];
    
    const matchesPoints = !showPointsOnly || tender.redeemableWithPoints;
    
    const matchesLocation = selectedLocations.length === 0 || 
      selectedLocations.some(loc => tender.location.includes(loc));

    return matchesSearch && matchesCategory && matchesStatus && matchesPrice && matchesPoints && matchesLocation;
  });

  const getDeadlineStatus = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const daysLeft = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysLeft <= 3) return { text: `${daysLeft}d left`, color: 'text-red-600 bg-red-50' };
    if (daysLeft <= 7) return { text: `${daysLeft}d left`, color: 'text-amber-600 bg-amber-50' };
    return { text: `${daysLeft}d left`, color: 'text-green-600 bg-green-50' };
  };

  const toggleLocation = (location: string) => {
    setSelectedLocations(prev =>
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedStatus('all');
    setPriceRange([0, 100000]);
    setShowPointsOnly(false);
    setSelectedLocations([]);
  };

  const activeFiltersCount = 
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedStatus !== 'all' ? 1 : 0) +
    (showPointsOnly ? 1 : 0) +
    selectedLocations.length +
    (priceRange[0] !== 0 || priceRange[1] !== 100000 ? 1 : 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Tender Marketplace</h1>
          <p className="text-gray-600">Browse and bid on government tenders from across India</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                  </h3>
                  {activeFiltersCount > 0 && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={clearFilters}
                      className="text-xs"
                    >
                      Clear All
                    </Button>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Category Filter */}
                  <div>
                    <Label className="mb-3 block">Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.slice(1).map(cat => (
                          <SelectItem key={cat} value={cat.toLowerCase()}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Status Filter */}
                  <div>
                    <Label className="mb-3 block">Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <Label className="mb-3 block">
                      Purchase Cost (₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()})
                    </Label>
                    <Slider
                      min={0}
                      max={100000}
                      step={5000}
                      value={priceRange}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                      className="mt-4"
                    />
                  </div>

                  {/* Location Filter */}
                  <div>
                    <Label className="mb-3 block">Location</Label>
                    <div className="space-y-2">
                      {locations.map(location => (
                        <div key={location} className="flex items-center space-x-2">
                          <Checkbox
                            id={location}
                            checked={selectedLocations.includes(location)}
                            onCheckedChange={() => toggleLocation(location)}
                          />
                          <Label htmlFor={location} className="font-normal text-sm">
                            {location}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Points Redeemable */}
                  <div className="pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="points"
                        checked={showPointsOnly}
                        onCheckedChange={(checked) => setShowPointsOnly(checked as boolean)}
                      />
                      <Label htmlFor="points" className="font-normal flex items-center gap-1">
                        <Trophy className="h-4 w-4 text-amber-500" />
                        Redeemable with Points
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search & Mobile Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by tender title, department, or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild className="lg:hidden">
                    <Button variant="outline" className="relative">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <Badge className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 overflow-y-auto">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 space-y-6">
                      {/* Mobile filters content - same as desktop */}
                      <div>
                        <Label className="mb-3 block">Category</Label>
                        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {categories.slice(1).map(cat => (
                              <SelectItem key={cat} value={cat.toLowerCase()}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label className="mb-3 block">Location</Label>
                        <div className="space-y-2">
                          {locations.map(location => (
                            <div key={location} className="flex items-center space-x-2">
                              <Checkbox
                                id={`mobile-${location}`}
                                checked={selectedLocations.includes(location)}
                                onCheckedChange={() => toggleLocation(location)}
                              />
                              <Label htmlFor={`mobile-${location}`} className="font-normal text-sm">
                                {location}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Button onClick={clearFilters} variant="outline" className="w-full">
                        Clear All Filters
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              {/* Active Filters Tags */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedCategory !== 'all' && (
                    <Badge variant="secondary" className="gap-1">
                      {selectedCategory}
                      <X 
                        className="h-3 w-3 cursor-pointer" 
                        onClick={() => setSelectedCategory('all')}
                      />
                    </Badge>
                  )}
                  {selectedLocations.map(loc => (
                    <Badge key={loc} variant="secondary" className="gap-1">
                      {loc}
                      <X 
                        className="h-3 w-3 cursor-pointer" 
                        onClick={() => toggleLocation(loc)}
                      />
                    </Badge>
                  ))}
                  {showPointsOnly && (
                    <Badge variant="secondary" className="gap-1">
                      Points Redeemable
                      <X 
                        className="h-3 w-3 cursor-pointer" 
                        onClick={() => setShowPointsOnly(false)}
                      />
                    </Badge>
                  )}
                </div>
              )}

              {/* Results Count */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold">{filteredTenders.length}</span> tenders
                </p>
                <Select defaultValue="relevance">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Most Relevant</SelectItem>
                    <SelectItem value="deadline">Deadline (Nearest)</SelectItem>
                    <SelectItem value="value-high">Value (High to Low)</SelectItem>
                    <SelectItem value="value-low">Value (Low to High)</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Tender Grid */}
            <div className="space-y-4">
              {filteredTenders.length === 0 ? (
                <Card>
                  <CardContent className="py-16 text-center">
                    <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No tenders found</h3>
                    <p className="text-gray-600 mb-4">Try adjusting your filters or search query</p>
                    <Button onClick={clearFilters}>Clear All Filters</Button>
                  </CardContent>
                </Card>
              ) : (
                filteredTenders.map((tender) => {
                  const deadlineStatus = getDeadlineStatus(tender.deadline);
                  
                  return (
                    <Card key={tender.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3 mb-3">
                              <Badge variant="outline">{tender.category}</Badge>
                              <Badge className={deadlineStatus.color}>{deadlineStatus.text}</Badge>
                              {tender.redeemableWithPoints && (
                                <Badge variant="secondary" className="gap-1">
                                  <Trophy className="h-3 w-3" />
                                  {tender.pointsCost} pts
                                </Badge>
                              )}
                            </div>

                            <h3 className="text-lg font-semibold mb-2">{tender.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">{tender.tenderId}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <TrendingUp className="h-4 w-4" />
                                <span className="font-medium">{tender.department}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <MapPin className="h-4 w-4" />
                                <span>{tender.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <IndianRupee className="h-4 w-4" />
                                <span>Est. Value: ₹{(tender.estimatedValue / 10000000).toFixed(2)}Cr</span>
                              </div>
                              <div className="flex items-center gap-2 text-gray-600">
                                <Users className="h-4 w-4" />
                                <span>{tender.currentBids || 0} Active Bids</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-start lg:items-end gap-3 lg:min-w-[200px]">
                            <div className="text-right">
                              <p className="text-sm text-gray-600 mb-1">Purchase Cost</p>
                              <p className="text-2xl font-bold text-gray-900">
                                ₹{tender.purchaseCost.toLocaleString('en-IN')}
                              </p>
                              <p className="text-xs text-green-600 flex items-center gap-1 justify-end mt-1">
                                <Trophy className="h-3 w-3" />
                                Earn {tender.pointsEarned} points
                              </p>
                            </div>

                            <Link to={`/tender/${tender.id}`} className="w-full lg:w-auto">
                              <Button className="w-full">
                                View Details
                                <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>

            {/* Load More */}
            {filteredTenders.length > 0 && filteredTenders.length >= 10 && (
              <div className="mt-8 text-center">
                <Button variant="outline" size="lg">
                  Load More Tenders
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
