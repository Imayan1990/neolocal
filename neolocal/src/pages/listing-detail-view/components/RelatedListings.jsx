import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RelatedListings = ({ currentBusinessId = null, category = "Restaurant" }) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const mockRelatedListings = [
    {
      id: 1,
      name: "Bella Vista Restaurant",
      category: "Italian Restaurant",
      rating: 4.6,
      reviewCount: 89,
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
      address: "456 Oak Avenue",
      distance: "0.3 miles",
      priceRange: "$$"
    },
    {
      id: 2,
      name: "The Coffee Corner",
      category: "Coffee Shop",
      rating: 4.4,
      reviewCount: 156,
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400",
      address: "789 Pine Street",
      distance: "0.5 miles",
      priceRange: "$"
    },
    {
      id: 3,
      name: "Sakura Sushi Bar",
      category: "Japanese Restaurant",
      rating: 4.7,
      reviewCount: 203,
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
      address: "321 Maple Drive",
      distance: "0.7 miles",
      priceRange: "$$$"
    },
    {
      id: 4,
      name: "Green Garden Bistro",
      category: "Healthy Food",
      rating: 4.3,
      reviewCount: 74,
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
      address: "654 Elm Street",
      distance: "0.8 miles",
      priceRange: "$$"
    },
    {
      id: 5,
      name: "Pizza Palace",
      category: "Pizza Restaurant",
      rating: 4.2,
      reviewCount: 312,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
      address: "987 Cedar Lane",
      distance: "1.0 miles",
      priceRange: "$"
    },
    {
      id: 6,
      name: "The Steakhouse",
      category: "Steakhouse",
      rating: 4.8,
      reviewCount: 145,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
      address: "147 Birch Road",
      distance: "1.2 miles",
      priceRange: "$$$$"
    }
  ];

  const filteredListings = mockRelatedListings?.filter(listing => listing?.id !== currentBusinessId);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={12} className="text-amber-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={12} className="text-amber-400 fill-current" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={12} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  const handleListingClick = (listingId) => {
    navigate(`/listing-detail-view?id=${listingId}`);
  };

  const scrollLeft = () => {
    if (scrollRef?.current) {
      scrollRef?.current?.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef?.current) {
      scrollRef?.current?.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  if (filteredListings?.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-foreground">Similar Businesses</h3>
        <div className="hidden sm:flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            className="w-8 h-8"
          >
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            className="w-8 h-8"
          >
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {filteredListings?.map((listing) => (
          <div
            key={listing?.id}
            className="flex-shrink-0 w-72 bg-card border border-border rounded-lg overflow-hidden hover:shadow-prominent transition-all cursor-pointer group"
            onClick={() => handleListingClick(listing?.id)}
          >
            <div className="relative h-40 overflow-hidden">
              <Image
                src={listing?.image}
                alt={listing?.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded px-2 py-1 text-xs font-medium">
                {listing?.distance}
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                  {listing?.name}
                </h4>
                <p className="text-sm text-muted-foreground">{listing?.category}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    {renderStars(listing?.rating)}
                  </div>
                  <span className="text-sm font-medium text-foreground">{listing?.rating}</span>
                  <span className="text-sm text-muted-foreground">({listing?.reviewCount})</span>
                </div>
                <span className="text-sm font-medium text-primary">{listing?.priceRange}</span>
              </div>

              <div className="flex items-center text-sm text-muted-foreground">
                <Icon name="MapPin" size={14} className="mr-1 flex-shrink-0" />
                <span className="line-clamp-1">{listing?.address}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Mobile scroll indicators */}
      <div className="flex justify-center space-x-2 sm:hidden">
        <div className="w-2 h-2 bg-muted rounded-full"></div>
        <div className="w-2 h-2 bg-primary rounded-full"></div>
        <div className="w-2 h-2 bg-muted rounded-full"></div>
      </div>
    </div>
  );
};

export default RelatedListings;