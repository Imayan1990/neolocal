import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import MetricsCard from './components/MetricsCard';
import PendingListingsTable from './components/PendingListingsTable';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import FilterBar from './components/FilterBar';
import FlaggedContentAlerts from './components/FlaggedContentAlerts';

import Button from '../../components/ui/Button';

const AdminDashboard = () => {
  const [currentUser] = useState({
    id: 1,
    name: "Admin User",
    email: "admin@neolocal.com",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  });

  const [filters, setFilters] = useState({});
  const [refreshKey, setRefreshKey] = useState(0);

  // Mock metrics data
  const metricsData = [
    {
      title: "Pending Approvals",
      value: "24",
      change: "+12%",
      changeType: "positive",
      icon: "Clock"
    },
    {
      title: "Total Listings",
      value: "1,847",
      change: "+8.2%",
      changeType: "positive",
      icon: "Building2"
    },
    {
      title: "Active Users",
      value: "892",
      change: "+15.3%",
      changeType: "positive",
      icon: "Users"
    },
    {
      title: "Monthly Revenue",
      value: "$12,450",
      change: "-2.1%",
      changeType: "negative",
      icon: "DollarSign"
    }
  ];

  // Mock pending listings data
  const [pendingListings] = useState([
    {
      id: 1,
      businessName: "Bella Vista Restaurant",
      category: "Restaurant",
      location: "Downtown, San Francisco",
      submissionDate: new Date(Date.now() - 2 * 60 * 60 * 1000),
      timeAgo: "2 hours ago",
      priority: "high",
      thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=150&h=150&fit=crop",
      user: {
        name: "Maria Rodriguez",
        email: "maria@bellavista.com",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 2,
      businessName: "TechFix Solutions",
      category: "Services",
      location: "Mission District, San Francisco",
      submissionDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
      timeAgo: "5 hours ago",
      priority: "medium",
      thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&h=150&fit=crop",
      user: {
        name: "David Chen",
        email: "david@techfix.com",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 3,
      businessName: "Green Leaf Pharmacy",
      category: "Healthcare",
      location: "Castro, San Francisco",
      submissionDate: new Date(Date.now() - 8 * 60 * 60 * 1000),
      timeAgo: "8 hours ago",
      priority: "low",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=150&h=150&fit=crop",
      user: {
        name: "Sarah Johnson",
        email: "sarah@greenleaf.com",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 4,
      businessName: "Urban Fitness Center",
      category: "Fitness",
      location: "SOMA, San Francisco",
      submissionDate: new Date(Date.now() - 12 * 60 * 60 * 1000),
      timeAgo: "12 hours ago",
      priority: "high",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop",
      user: {
        name: "Mike Thompson",
        email: "mike@urbanfitness.com",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 5,
      businessName: "Artisan Coffee Roasters",
      category: "Food & Beverage",
      location: "Haight-Ashbury, San Francisco",
      submissionDate: new Date(Date.now() - 18 * 60 * 60 * 1000),
      timeAgo: "18 hours ago",
      priority: "medium",
      thumbnail: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=150&h=150&fit=crop",
      user: {
        name: "Emma Wilson",
        email: "emma@artisancoffee.com",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
      }
    }
  ]);

  // Mock activity feed data
  const [activities] = useState([
    {
      id: 1,
      type: "approval",
      title: "Listing Approved",
      description: "Golden Gate Bakery has been approved and is now live",
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      user: {
        name: "Admin User",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 2,
      type: "new_listing",
      title: "New Listing Submitted",
      description: "Pacific Heights Dental submitted a new listing for review",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      user: {
        name: "Dr. Jennifer Lee",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 3,
      type: "user_registration",
      title: "New User Registered",
      description: "Alex Martinez joined as a business owner",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      user: {
        name: "Alex Martinez",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
      }
    },
    {
      id: 4,
      type: "flagged_content",
      title: "Content Flagged",
      description: "Sunset Grill listing has been flagged for review",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
      user: null
    },
    {
      id: 5,
      type: "payment",
      title: "Premium Upgrade",
      description: "Marina Yoga Studio upgraded to premium listing",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      user: {
        name: "Lisa Park",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
      }
    }
  ]);

  // Mock flagged content data
  const [flaggedContent] = useState([
    {
      id: 1,
      title: "Sunset Grill - Inappropriate Images",
      reason: "inappropriate_content",
      severity: "critical",
      reportedBy: "Multiple Users",
      timeAgo: "2 hours ago",
      reportCount: 5,
      preview: {
        type: "image",
        url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=150&h=150&fit=crop",
        description: "Restaurant interior photo flagged as inappropriate"
      }
    },
    {
      id: 2,
      title: "QuickFix Auto - Spam Content",
      reason: "spam",
      severity: "high",
      reportedBy: "John Doe",
      timeAgo: "4 hours ago",
      reportCount: 3,
      preview: {
        type: "text",
        description: "Listing contains repetitive promotional content"
      }
    },
    {
      id: 3,
      title: "Best Deals Store - Fake Listing",
      reason: "fake_listing",
      severity: "medium",
      reportedBy: "Sarah Smith",
      timeAgo: "6 hours ago",
      reportCount: 2,
      preview: {
        type: "text",
        description: "Business address appears to be non-existent"
      }
    }
  ]);

  const handleMetricClick = (metric) => {
    console.log('Metric clicked:', metric);
    // Navigate to detailed view
  };

  const handleApprove = (listingId) => {
    console.log('Approving listing:', listingId);
    // Implement approval logic
  };

  const handleReject = (listingId) => {
    console.log('Rejecting listing:', listingId);
    // Implement rejection logic
  };

  const handleViewDetails = (listingId) => {
    console.log('Viewing details for listing:', listingId);
    // Navigate to listing detail view
  };

  const handleBulkAction = (action, selectedIds) => {
    console.log(`Bulk ${action} for listings:`, selectedIds);
    // Implement bulk action logic
  };

  const handleQuickAction = (actionId) => {
    console.log('Quick action:', actionId);
    // Implement quick action logic
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    console.log('Filters changed:', newFilters);
    // Implement filtering logic
  };

  const handleExport = () => {
    console.log('Exporting data with filters:', filters);
    // Implement export functionality
  };

  const handleReviewFlagged = (itemId) => {
    console.log('Reviewing flagged content:', itemId);
    // Navigate to content review page
  };

  const handleDismissFlagged = (itemId) => {
    console.log('Dismissing flagged content:', itemId);
    // Implement dismiss logic
  };

  const handleNavigation = (path) => {
    console.log('Navigating to:', path);
    // Handle navigation
  };

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onNavigate={handleNavigation} />
      <main className="container mx-auto px-4 py-6">
        {/* Breadcrumb Navigation */}
        <BreadcrumbNavigation className="mb-6" />
        
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Manage platform operations, review listings, and monitor system health
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button variant="outline" iconName="RefreshCw" onClick={() => setRefreshKey(prev => prev + 1)}>
              Refresh
            </Button>
            <Button variant="default" iconName="Settings">
              Settings
            </Button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricsData?.map((metric, index) => (
            <MetricsCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              change={metric?.change}
              changeType={metric?.changeType}
              icon={metric?.icon}
              onClick={() => handleMetricClick(metric)}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Filter Bar */}
            <FilterBar
              onFilterChange={handleFilterChange}
              onExport={handleExport}
            />

            {/* Pending Listings Table */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">Pending Listings</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    {pendingListings?.length} items pending review
                  </span>
                  <div className="w-2 h-2 bg-warning rounded-full animate-pulse"></div>
                </div>
              </div>
              <PendingListingsTable
                listings={pendingListings}
                onApprove={handleApprove}
                onReject={handleReject}
                onViewDetails={handleViewDetails}
                onBulkAction={handleBulkAction}
              />
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Flagged Content Alerts */}
            <FlaggedContentAlerts
              flaggedItems={flaggedContent}
              onReview={handleReviewFlagged}
              onDismiss={handleDismissFlagged}
            />

            {/* Activity Feed */}
            <ActivityFeed activities={activities} />

            {/* Quick Actions */}
            <QuickActions onAction={handleQuickAction} />
          </div>
        </div>

        {/* Real-time Status Indicator */}
        <div className="fixed bottom-4 right-4 flex items-center space-x-2 bg-card border border-border rounded-lg px-3 py-2 shadow-prominent">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground">Live updates active</span>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;