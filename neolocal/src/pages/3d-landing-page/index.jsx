import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Scene3D from './components/Scene3D';
import ListingPreviewCard from './components/ListingPreviewCard';
import ControlPanel from './components/ControlPanel';
import LoadingScreen from './components/LoadingScreen';
import WelcomeOverlay from './components/WelcomeOverlay';
import QuickStats from './components/QuickStats';

const LandingPage3D = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // State management
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [highlightedListings, setHighlightedListings] = useState([]);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [cameraPosition, setCameraPosition] = useState([10, 10, 10]);
  
  // Filter state
  const [filters, setFilters] = useState({
    categories: [],
    distance: null,
    rating: null
  });

  // Mock current user
  const currentUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    role: "business_owner"
  };

  // Mock listings data
  const mockListings = [
    {
      id: 1,
      name: "Bella Vista Restaurant",
      category: "restaurant",
      rating: 4.8,
      reviews: 324,
      distance: 0.3,
      x: 2,
      z: 3,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
      description: "Authentic Italian cuisine with a modern twist. Fresh ingredients and traditional recipes passed down through generations.",
      address: "123 Main Street, Downtown",
      phone: "(555) 123-4567",
      isOpen: true,
      hours: "Open until 10:00 PM"
    },
    {
      id: 2,
      name: "TechFix Solutions",
      category: "service",
      rating: 4.6,
      reviews: 156,
      distance: 0.8,
      x: -3,
      z: 1,
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400",
      description: "Professional computer and smartphone repair services. Quick turnaround times and competitive pricing.",
      address: "456 Tech Avenue, Business District",
      phone: "(555) 987-6543",
      isOpen: true,
      hours: "Open until 7:00 PM"
    },
    {
      id: 3,
      name: "Urban Threads Boutique",
      category: "retail",
      rating: 4.4,
      reviews: 89,
      distance: 1.2,
      x: 4,
      z: -2,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
      description: "Trendy fashion boutique featuring the latest styles and accessories for the modern urbanite.",
      address: "789 Fashion Lane, Shopping Center",
      phone: "(555) 456-7890",
      isOpen: false,
      hours: "Closed • Opens 9:00 AM"
    },
    {
      id: 4,
      name: "Harmony Health Clinic",
      category: "healthcare",
      rating: 4.9,
      reviews: 267,
      distance: 0.6,
      x: -1,
      z: -4,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400",
      description: "Comprehensive healthcare services with a focus on preventive care and patient wellness.",
      address: "321 Wellness Drive, Medical Plaza",
      phone: "(555) 234-5678",
      isOpen: true,
      hours: "Open until 6:00 PM"
    },
    {
      id: 5,
      name: "Groove Music Lounge",
      category: "entertainment",
      rating: 4.3,
      reviews: 198,
      distance: 1.5,
      x: 0,
      z: 5,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
      description: "Live music venue featuring local artists and touring acts. Great atmosphere and craft cocktails.",
      address: "654 Music Row, Entertainment District",
      phone: "(555) 345-6789",
      isOpen: false,
      hours: "Closed • Opens 7:00 PM"
    },
    {
      id: 6,
      name: "Sunrise Coffee Co.",
      category: "restaurant",
      rating: 4.7,
      reviews: 412,
      distance: 0.4,
      x: -2,
      z: 2,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400",
      description: "Artisan coffee roasters serving premium single-origin beans and fresh pastries daily.",
      address: "987 Coffee Street, Arts Quarter",
      phone: "(555) 678-9012",
      isOpen: true,
      hours: "Open until 8:00 PM"
    }
  ];

  // Loading simulation
  useEffect(() => {
    const loadingSteps = [
      { progress: 25, message: "Initializing 3D engine..." },
      { progress: 50, message: "Loading business listings..." },
      { progress: 75, message: "Preparing interactive map..." },
      { progress: 100, message: "Ready to explore!" }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < loadingSteps?.length) {
        setLoadingProgress(loadingSteps?.[currentStep]?.progress);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          // Show welcome overlay for first-time users
          const hasVisited = localStorage.getItem('neolocal-visited');
          if (!hasVisited) {
            setShowWelcome(true);
            localStorage.setItem('neolocal-visited', 'true');
          }
        }, 500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Handle search from URL params
  useEffect(() => {
    const searchQuery = searchParams?.get('q');
    if (searchQuery) {
      handleSearch(searchQuery);
    }
  }, [searchParams]);

  // Search functionality
  const handleSearch = useCallback((query) => {
    if (!query) return;
    
    const matchingListings = mockListings?.filter(listing =>
      listing?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
      listing?.category?.toLowerCase()?.includes(query?.toLowerCase()) ||
      listing?.description?.toLowerCase()?.includes(query?.toLowerCase())
    );
    
    setHighlightedListings(matchingListings?.map(l => l?.id));
    
    // Navigate to search results if no matches in 3D view
    if (matchingListings?.length === 0) {
      navigate(`/search-results?q=${encodeURIComponent(query)}`);
    }
  }, [navigate]);

  // Navigation handlers
  const handleNavigation = (path) => {
    navigate(path);
  };

  const handlePinClick = (listing) => {
    setSelectedListing(listing);
    // Play audio feedback if enabled
    if (audioEnabled) {
      // Audio feedback would be implemented here
      console.log('Playing pin click sound');
    }
  };

  const handleViewDetails = (listing) => {
    navigate(`/listing-detail-view?id=${listing?.id}`);
  };

  // 3D Controls
  const handleResetView = () => {
    setCameraPosition([10, 10, 10]);
  };

  const handleZoomIn = () => {
    setCameraPosition(prev => [prev?.[0] * 0.8, prev?.[1] * 0.8, prev?.[2] * 0.8]);
  };

  const handleZoomOut = () => {
    setCameraPosition(prev => [prev?.[0] * 1.2, prev?.[1] * 1.2, prev?.[2] * 1.2]);
  };

  const handleCameraChange = () => {
    // Camera change handler for OrbitControls
  };

  const handleAudioToggle = () => {
    setAudioEnabled(!audioEnabled);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setHighlightedListings([]); // Clear highlights when filters change
  };

  const handleWelcomeDismiss = () => {
    setShowWelcome(false);
  };

  const handleStartTour = () => {
    // Could implement a guided tour here
    console.log('Starting guided tour');
  };

  if (isLoading) {
    return <LoadingScreen progress={loadingProgress} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header 
        currentUser={currentUser}
        onNavigate={handleNavigation}
      />

      {/* Main 3D Content */}
      <div className="relative h-[calc(100vh-4rem)]">
        {/* Quick Stats Overlay */}
        <QuickStats listings={mockListings} filters={filters} />

        {/* 3D Scene */}
        <Scene3D
          listings={mockListings}
          onPinClick={handlePinClick}
          highlightedListings={highlightedListings}
          cameraPosition={cameraPosition}
          onCameraChange={handleCameraChange}
        />

        {/* Control Panel */}
        <ControlPanel
          onResetView={handleResetView}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          filters={filters}
          onFilterChange={handleFilterChange}
          audioEnabled={audioEnabled}
          onAudioToggle={handleAudioToggle}
        />

        {/* Listing Preview Modal */}
        {selectedListing && (
          <ListingPreviewCard
            listing={selectedListing}
            onClose={() => setSelectedListing(null)}
            onViewDetails={handleViewDetails}
          />
        )}

        {/* Welcome Overlay */}
        {showWelcome && (
          <WelcomeOverlay
            onDismiss={handleWelcomeDismiss}
            onStartTour={handleStartTour}
          />
        )}
      </div>
    </div>
  );
};

export default LandingPage3D;