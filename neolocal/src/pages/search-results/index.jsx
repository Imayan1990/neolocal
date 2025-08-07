import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import FilterPanel from './components/FilterPanel';
import ResultCard from './components/ResultCard';
import SortDropdown from './components/SortDropdown';
import MapView from './components/MapView';
import LoadingSkeleton from './components/LoadingSkeleton';
import ActiveFilters from './components/ActiveFilters';

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentSort, setCurrentSort] = useState('relevance');

  // Get search query from URL params
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams?.get('q') || '';

  // Mock current user
  const currentUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    role: "user"
  };

  // Filter state
  const [filters, setFilters] = useState({
    categories: [],
    priceRanges: [],
    rating: '',
    radius: 25,
    openNow: false
  });

  // Mock business data
  const [businesses, setBusinesses] = useState([
    {
      id: 1,
      name: "Bella Vista Restaurant",
      category: "Italian Restaurant",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
      rating: 4.8,
      reviewCount: 324,
      distance: 0.8,
      priceRange: 3,
      isOpen: true,
      isSaved: false,
      phone: "+1-555-0123",
      description: "Authentic Italian cuisine with fresh pasta made daily. Family-owned restaurant serving traditional recipes passed down through generations.",
      features: ["Outdoor Seating", "Wine Bar", "Takeout", "Reservations"]
    },
    {
      id: 2,
      name: "TechFix Solutions",
      category: "Computer Repair",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop",
      rating: 4.6,
      reviewCount: 189,
      distance: 1.2,
      priceRange: 2,
      isOpen: true,
      isSaved: true,
      phone: "+1-555-0124",
      description: "Professional computer and smartphone repair services. Quick turnaround times with warranty on all repairs.",
      features: ["Same Day Service", "Data Recovery", "Warranty", "Free Diagnostics"]
    },
    {
      id: 3,
      name: "Serenity Spa & Wellness",
      category: "Beauty & Spa",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop",
      rating: 4.9,
      reviewCount: 267,
      distance: 2.1,
      priceRange: 4,
      isOpen: false,
      isSaved: false,
      phone: "+1-555-0125",
      description: "Luxury spa offering massage therapy, facials, and wellness treatments in a tranquil environment.",
      features: ["Massage Therapy", "Facials", "Couples Packages", "Gift Cards"]
    },
    {
      id: 4,
      name: "Green Thumb Garden Center",
      category: "Garden & Nursery",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
      rating: 4.4,
      reviewCount: 156,
      distance: 3.5,
      priceRange: 2,
      isOpen: true,
      isSaved: false,
      phone: "+1-555-0126",
      description: "Complete garden center with plants, tools, and expert advice for all your gardening needs.",
      features: ["Plant Care Advice", "Delivery Service", "Seasonal Plants", "Garden Tools"]
    },
    {
      id: 5,
      name: "Metro Fitness Club",
      category: "Fitness & Gym",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      rating: 4.3,
      reviewCount: 445,
      distance: 1.8,
      priceRange: 2,
      isOpen: true,
      isSaved: true,
      phone: "+1-555-0127",
      description: "Modern fitness facility with state-of-the-art equipment, group classes, and personal training.",
      features: ["24/7 Access", "Group Classes", "Personal Training", "Pool"]
    },
    {
      id: 6,
      name: "Artisan Coffee Roasters",
      category: "Coffee Shop",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
      rating: 4.7,
      reviewCount: 298,
      distance: 0.5,
      priceRange: 2,
      isOpen: true,
      isSaved: false,
      phone: "+1-555-0128",
      description: "Specialty coffee roasted in-house daily. Cozy atmosphere perfect for work or relaxation.",
      features: ["WiFi", "Outdoor Seating", "Fresh Roasted", "Pastries"]
    }
  ]);

  const [displayedBusinesses, setDisplayedBusinesses] = useState(businesses?.slice(0, 6));

  // Calculate active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.categories?.length > 0) count += filters?.categories?.length;
    if (filters?.priceRanges?.length > 0) count += filters?.priceRanges?.length;
    if (filters?.rating) count += 1;
    if (filters?.radius !== 25) count += 1;
    if (filters?.openNow) count += 1;
    return count;
  };

  // Handle navigation
  const handleNavigation = (path) => {
    navigate(path);
  };

  // Handle filter changes
  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In a real app, this would trigger an API call
    console.log('Filters updated:', newFilters);
  };

  // Handle sort changes
  const handleSortChange = (sortValue) => {
    setCurrentSort(sortValue);
    // In a real app, this would trigger an API call with new sort
    console.log('Sort changed to:', sortValue);
  };

  // Handle business save
  const handleBusinessSave = (businessId, isSaved) => {
    setBusinesses(prev => prev?.map(business => 
      business?.id === businessId ? { ...business, isSaved } : business
    ));
    setDisplayedBusinesses(prev => prev?.map(business => 
      business?.id === businessId ? { ...business, isSaved } : business
    ));
  };

  // Handle business share
  const handleBusinessShare = (business) => {
    if (navigator.share) {
      navigator.share({
        title: business?.name,
        text: business?.description,
        url: window.location?.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard?.writeText(window.location?.href);
      alert('Link copied to clipboard!');
    }
  };

  // Handle load more
  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const nextBatch = businesses?.slice(displayedBusinesses?.length, displayedBusinesses?.length + 6);
      setDisplayedBusinesses(prev => [...prev, ...nextBatch]);
      setIsLoading(false);
      if (displayedBusinesses?.length + nextBatch?.length >= businesses?.length) {
        setHasMore(false);
      }
    }, 1000);
  };

  // Handle infinite scroll
  const handleScroll = useCallback(() => {
    if (window.innerHeight + document.documentElement?.scrollTop !== document.documentElement?.offsetHeight || isLoading || !hasMore) {
      return;
    }
    handleLoadMore();
  }, [isLoading, hasMore]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Handle remove filter
  const handleRemoveFilter = (filterType, filterValue) => {
    const newFilters = { ...filters };
    
    switch (filterType) {
      case 'category':
        newFilters.categories = newFilters?.categories?.filter(cat => cat !== filterValue);
        break;
      case 'price':
        newFilters.priceRanges = newFilters?.priceRanges?.filter(price => price !== filterValue);
        break;
      case 'rating':
        newFilters.rating = '';
        break;
      case 'radius':
        newFilters.radius = 25;
        break;
      case 'openNow':
        newFilters.openNow = false;
        break;
    }
    
    setFilters(newFilters);
  };

  // Handle clear all filters
  const handleClearAllFilters = () => {
    setFilters({
      categories: [],
      priceRanges: [],
      rating: '',
      radius: 25,
      openNow: false
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onNavigate={handleNavigation} />
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <BreadcrumbNavigation className="mb-4" />

        {/* Search Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Businesses'}
              </h1>
              <p className="text-muted-foreground">
                Found {businesses?.length} businesses near you
              </p>
            </div>
            
            {/* View Toggle */}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                iconName="List"
                iconPosition="left"
              >
                List
              </Button>
              <Button
                variant={viewMode === 'map' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
                iconName="Map"
                iconPosition="left"
              >
                Map
              </Button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        <ActiveFilters
          filters={filters}
          onRemoveFilter={handleRemoveFilter}
          onClearAll={handleClearAllFilters}
          className="mb-6"
        />

        <div className="flex gap-6">
          {/* Filter Panel */}
          <FilterPanel
            isOpen={isFilterPanelOpen}
            onClose={() => setIsFilterPanelOpen(false)}
            filters={filters}
            onFiltersChange={handleFiltersChange}
            activeFilterCount={getActiveFilterCount()}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => setIsFilterPanelOpen(true)}
                  className="lg:hidden"
                  iconName="Filter"
                  iconPosition="left"
                >
                  Filters {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
                </Button>
                
                <span className="text-sm text-muted-foreground">
                  Showing {displayedBusinesses?.length} of {businesses?.length} results
                </span>
              </div>

              <SortDropdown
                currentSort={currentSort}
                onSortChange={handleSortChange}
              />
            </div>

            {/* Content Area */}
            {viewMode === 'list' ? (
              <div className="space-y-6">
                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {displayedBusinesses?.map((business) => (
                    <ResultCard
                      key={business?.id}
                      business={business}
                      onSave={handleBusinessSave}
                      onShare={handleBusinessShare}
                    />
                  ))}
                </div>

                {/* Loading Skeleton */}
                {isLoading && (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <LoadingSkeleton count={6} />
                  </div>
                )}

                {/* Load More Button */}
                {!isLoading && hasMore && (
                  <div className="flex justify-center pt-8">
                    <Button
                      variant="outline"
                      onClick={handleLoadMore}
                      iconName="ChevronDown"
                      iconPosition="right"
                    >
                      Load More Results
                    </Button>
                  </div>
                )}

                {/* End of Results */}
                {!hasMore && displayedBusinesses?.length > 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">
                      You've reached the end of the results
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Map View */
              (<div className="h-[600px] lg:h-[700px]">
                <MapView
                  businesses={businesses}
                  onBusinessSelect={(business) => {
                    navigate('/listing-detail-view', { state: { businessId: business?.id } });
                  }}
                />
              </div>)
            )}

            {/* No Results */}
            {displayedBusinesses?.length === 0 && !isLoading && (
              <div className="text-center py-12">
                <Icon name="Search" size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No businesses found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search terms to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={handleClearAllFilters}
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;