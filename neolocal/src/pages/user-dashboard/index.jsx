import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import AccountSummaryCards from './components/AccountSummaryCards';
import ListingCard from './components/ListingCard';
import FilterTabs from './components/FilterTabs';
import RecentActivityFeed from './components/RecentActivityFeed';
import QuickActionsPanel from './components/QuickActionsPanel';
import SearchAndSort from './components/SearchAndSort';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('updated_desc');
  const [filteredListings, setFilteredListings] = useState([]);

  // Mock current user data
  const currentUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    role: "business_owner"
  };

  // Mock summary data
  const summaryData = {
    activeListings: 12,
    totalViews: 8547,
    pendingApprovals: 3,
    monthlyRevenue: 2450
  };

  // Mock listings data
  const mockListings = [
    {
      id: 1,
      title: "Bella Vista Italian Restaurant",
      thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
      status: "active",
      location: "Downtown Seattle",
      views: 1247,
      rating: 4.8,
      updatedAt: "2 days ago",
      category: "Restaurant"
    },
    {
      id: 2,
      title: "TechFix Computer Repair",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
      status: "pending",
      location: "Capitol Hill",
      views: 523,
      rating: 4.6,
      updatedAt: "1 day ago",
      category: "Technology"
    },
    {
      id: 3,
      title: "Green Thumb Garden Center",
      thumbnail: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      status: "active",
      location: "Fremont",
      views: 892,
      rating: 4.9,
      updatedAt: "3 days ago",
      category: "Garden & Home"
    },
    {
      id: 4,
      title: "Sunrise Yoga Studio",
      thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      status: "rejected",
      location: "Queen Anne",
      views: 234,
      rating: 4.5,
      updatedAt: "5 days ago",
      category: "Health & Fitness"
    },
    {
      id: 5,
      title: "Artisan Coffee Roasters",
      thumbnail: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
      status: "expired",
      location: "Ballard",
      views: 1456,
      rating: 4.7,
      updatedAt: "1 week ago",
      category: "Food & Beverage"
    },
    {
      id: 6,
      title: "Premier Auto Detailing",
      thumbnail: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop",
      status: "active",
      location: "Georgetown",
      views: 678,
      rating: 4.4,
      updatedAt: "4 days ago",
      category: "Automotive"
    }
  ];

  // Mock recent activities
  const recentActivities = [
    {
      id: 1,
      type: "listing_approved",
      message: "Your listing \'Bella Vista Italian Restaurant\' has been approved",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      listingTitle: "Bella Vista Italian Restaurant",
      unread: true
    },
    {
      id: 2,
      type: "listing_viewed",
      message: "Someone viewed your listing",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      listingTitle: "TechFix Computer Repair",
      unread: true
    },
    {
      id: 3,
      type: "payment_received",
      message: "Premium listing payment received - $29.99",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      unread: false
    },
    {
      id: 4,
      type: "listing_rejected",
      message: "Your listing needs additional information",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      listingTitle: "Sunrise Yoga Studio",
      unread: false
    },
    {
      id: 5,
      type: "message_received",
      message: "New customer inquiry received",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      listingTitle: "Green Thumb Garden Center",
      unread: false
    }
  ];

  // Filter and search logic
  useEffect(() => {
    let filtered = mockListings;

    // Apply status filter
    if (activeFilter !== 'all') {
      filtered = filtered?.filter(listing => listing?.status === activeFilter);
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(listing =>
        listing?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        listing?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        listing?.category?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'title_asc':
          return a?.title?.localeCompare(b?.title);
        case 'title_desc':
          return b?.title?.localeCompare(a?.title);
        case 'views_desc':
          return b?.views - a?.views;
        case 'rating_desc':
          return b?.rating - a?.rating;
        case 'created_desc': case'updated_desc':
        default:
          return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
    });

    setFilteredListings(filtered);
  }, [activeFilter, searchQuery, sortBy]);

  // Calculate filter counts
  const filterCounts = {
    all: mockListings?.length,
    active: mockListings?.filter(l => l?.status === 'active')?.length,
    pending: mockListings?.filter(l => l?.status === 'pending')?.length,
    expired: mockListings?.filter(l => l?.status === 'expired')?.length
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  const handleEditListing = (listingId) => {
    navigate(`/create-edit-listing?id=${listingId}`);
  };

  const handleDuplicateListing = (listingId) => {
    console.log('Duplicate listing:', listingId);
    // In real app, this would create a copy and navigate to edit
    navigate(`/create-edit-listing?duplicate=${listingId}`);
  };

  const handleDeleteListing = (listingId) => {
    console.log('Delete listing:', listingId);
    // In real app, this would show confirmation dialog and delete
  };

  const handleViewListingDetails = (listingId) => {
    navigate(`/listing-detail-view?id=${listingId}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onNavigate={handleNavigate} />
      <main className="container mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <BreadcrumbNavigation className="mb-6" />

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {currentUser?.name}
            </h1>
            <p className="text-muted-foreground">
              Manage your listings and track your business performance
            </p>
          </div>
          
          <div className="mt-4 sm:mt-0">
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={() => handleNavigate('/create-edit-listing')}
            >
              Create New Listing
            </Button>
          </div>
        </div>

        {/* Account Summary Cards */}
        <AccountSummaryCards summaryData={summaryData} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* My Listings Section */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-card-foreground">
                  My Listings
                </h2>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Building2" size={16} />
                  <span>{filteredListings?.length} of {mockListings?.length} listings</span>
                </div>
              </div>

              {/* Filter Tabs */}
              <FilterTabs
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                counts={filterCounts}
              />

              {/* Search and Sort */}
              <SearchAndSort
                onSearch={setSearchQuery}
                onSort={setSortBy}
                searchQuery={searchQuery}
                sortBy={sortBy}
              />

              {/* Listings Grid */}
              {filteredListings?.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Building2" size={64} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">
                    {searchQuery || activeFilter !== 'all' ? 'No listings found' : 'No listings yet'}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery || activeFilter !== 'all' ?'Try adjusting your search or filter criteria' :'Create your first listing to get started'
                    }
                  </p>
                  {!searchQuery && activeFilter === 'all' && (
                    <Button
                      variant="default"
                      iconName="Plus"
                      iconPosition="left"
                      onClick={() => handleNavigate('/create-edit-listing')}
                    >
                      Create Your First Listing
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredListings?.map((listing) => (
                    <ListingCard
                      key={listing?.id}
                      listing={listing}
                      onEdit={handleEditListing}
                      onDuplicate={handleDuplicateListing}
                      onDelete={handleDeleteListing}
                      onViewDetails={handleViewListingDetails}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity Feed */}
            <RecentActivityFeed activities={recentActivities} />

            {/* Quick Actions Panel */}
            <QuickActionsPanel onNavigate={handleNavigate} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;