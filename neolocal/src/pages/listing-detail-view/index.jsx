import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ImageCarousel from './components/ImageCarousel';
import BusinessInfo from './components/BusinessInfo';
import BusinessHours from './components/BusinessHours';
import ReviewsSection from './components/ReviewsSection';
import RelatedListings from './components/RelatedListings';
import FloatingActions from './components/FloatingActions';

const ListingDetailView = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [currentUser] = useState({
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    role: "business_owner"
  });

  const businessId = searchParams?.get('id') || '1';

  // Mock business data
  const mockBusiness = {
    id: businessId,
    name: "The Garden Bistro",
    category: "Fine Dining Restaurant",
    rating: 4.6,
    reviewCount: 127,
    address: "456 Oak Avenue, Downtown District, New York, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "info@gardenbistro.com",
    website: "https://gardenbistro.com",
    description: `The Garden Bistro offers an exceptional fine dining experience in the heart of downtown. Our chef-driven menu features locally sourced ingredients, seasonal specialties, and innovative culinary techniques that have earned us recognition as one of the city's premier dining destinations.\n\nEstablished in 2018, we pride ourselves on creating memorable experiences through exceptional food, attentive service, and an elegant atmosphere. Whether you're celebrating a special occasion or enjoying an intimate dinner, our team is dedicated to exceeding your expectations.\n\nOur wine selection features over 200 carefully curated bottles from renowned vineyards around the world, perfectly paired with our seasonal menu offerings. We also offer private dining options for special events and corporate gatherings.`,
    coordinates: { lat: 40.7589, lng: -73.9851 },
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800",
      "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800"
    ],
    hours: {
      monday: { open: "17:00", close: "22:00", closed: false },
      tuesday: { open: "17:00", close: "22:00", closed: false },
      wednesday: { open: "17:00", close: "22:00", closed: false },
      thursday: { open: "17:00", close: "22:00", closed: false },
      friday: { open: "17:00", close: "23:00", closed: false },
      saturday: { open: "16:00", close: "23:00", closed: false },
      sunday: { open: "16:00", close: "21:00", closed: false }
    },
    pricing: {
      range: "$$$",
      description: "Upscale dining experience",
      details: [
        "Appetizers: $12-18",
        "Main Courses: $28-45",
        "Desserts: $8-12",
        "Wine by the glass: $9-16"
      ]
    }
  };

  const customBreadcrumbs = [
    { label: 'Home', path: '/3d-landing-page' },
    { label: 'Search Results', path: '/search-results' },
    { label: mockBusiness?.name, path: `/listing-detail-view?id=${businessId}`, isLast: true }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [businessId]);

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onNavigate={handleNavigation} />
      <main className="pb-20 lg:pb-8">
        {/* Header Section */}
        <div className="bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleBack}
                  className="lg:hidden"
                >
                  <Icon name="ArrowLeft" size={20} />
                </Button>
                <BreadcrumbNavigation customBreadcrumbs={customBreadcrumbs} />
              </div>
              
              {/* Desktop Actions */}
              <div className="hidden lg:flex items-center space-x-3">
                <Button variant="outline" size="sm">
                  <Icon name="Heart" size={16} className="mr-2" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <Icon name="Share" size={16} className="mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Carousel */}
              <ImageCarousel 
                images={mockBusiness?.images} 
                businessName={mockBusiness?.name}
              />

              {/* Business Information */}
              <BusinessInfo business={mockBusiness} />

              {/* Hours and Pricing */}
              <BusinessHours 
                hours={mockBusiness?.hours} 
                pricing={mockBusiness?.pricing}
              />

              {/* Reviews Section */}
              <ReviewsSection 
                overallRating={mockBusiness?.rating}
                totalReviews={mockBusiness?.reviewCount}
              />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Quick Actions Card */}
                <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button 
                      variant="default" 
                      fullWidth
                      onClick={() => window.location.href = `tel:${mockBusiness?.phone}`}
                    >
                      <Icon name="Phone" size={16} className="mr-2" />
                      Call Now
                    </Button>
                    <Button 
                      variant="outline" 
                      fullWidth
                      onClick={() => {
                        const query = encodeURIComponent(mockBusiness?.address);
                        window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
                      }}
                    >
                      <Icon name="Navigation" size={16} className="mr-2" />
                      Get Directions
                    </Button>
                    <Button 
                      variant="outline" 
                      fullWidth
                      onClick={() => window.open(mockBusiness?.website, '_blank')}
                    >
                      <Icon name="Globe" size={16} className="mr-2" />
                      Visit Website
                    </Button>
                  </div>
                </div>

                {/* Contact Info Card */}
                <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Contact Information</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start space-x-3">
                      <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{mockBusiness?.address}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Icon name="Phone" size={16} className="text-muted-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">{mockBusiness?.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Icon name="Mail" size={16} className="text-muted-foreground flex-shrink-0" />
                      <span className="text-muted-foreground">{mockBusiness?.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Listings */}
          <div className="mt-12">
            <RelatedListings 
              currentBusinessId={mockBusiness?.id}
              category={mockBusiness?.category}
            />
          </div>
        </div>
      </main>
      {/* Floating Actions */}
      <FloatingActions business={mockBusiness} />
    </div>
  );
};

export default ListingDetailView;