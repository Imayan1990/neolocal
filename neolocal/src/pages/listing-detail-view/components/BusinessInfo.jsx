import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BusinessInfo = ({ business = {} }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const {
    name = "Business Name",
    category = "Category",
    rating = 4.5,
    reviewCount = 127,
    address = "123 Main Street, City, State 12345",
    phone = "+1 (555) 123-4567",
    email = "contact@business.com",
    website = "https://business.com",
    description = "This is a comprehensive business description that provides detailed information about the services offered, company history, and what makes this business unique in the local market. We pride ourselves on exceptional customer service and quality products.",
    coordinates = { lat: 40.7128, lng: -74.0060 }
  } = business;

  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${email}`;
  };

  const handleWebsite = () => {
    window.open(website, '_blank', 'noopener,noreferrer');
  };

  const handleDirections = () => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={16} className="text-amber-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="StarHalf" size={16} className="text-amber-400 fill-current" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={16} className="text-muted-foreground" />
      );
    }

    return stars;
  };

  const truncatedDescription = description?.length > 150 
    ? description?.substring(0, 150) + "..."
    : description;

  return (
    <div className="space-y-6">
      {/* Business Header */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">{name}</h1>
            <p className="text-muted-foreground font-medium">{category}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            {renderStars(rating)}
          </div>
          <span className="font-semibold text-foreground">{rating}</span>
          <span className="text-muted-foreground">({reviewCount} reviews)</span>
        </div>
      </div>
      {/* Contact Information */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-4">
        <h3 className="font-semibold text-foreground flex items-center">
          <Icon name="MapPin" size={18} className="mr-2 text-primary" />
          Contact Information
        </h3>
        
        <div className="space-y-3">
          {/* Address */}
          <div className="flex items-start space-x-3">
            <Icon name="MapPin" size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-foreground">{address}</p>
              <Button 
                variant="link" 
                className="p-0 h-auto text-primary hover:text-primary/80"
                onClick={handleDirections}
              >
                Get directions
              </Button>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center space-x-3">
            <Icon name="Phone" size={16} className="text-muted-foreground flex-shrink-0" />
            <Button 
              variant="link" 
              className="p-0 h-auto text-primary hover:text-primary/80"
              onClick={handleCall}
            >
              {phone}
            </Button>
          </div>

          {/* Email */}
          <div className="flex items-center space-x-3">
            <Icon name="Mail" size={16} className="text-muted-foreground flex-shrink-0" />
            <Button 
              variant="link" 
              className="p-0 h-auto text-primary hover:text-primary/80"
              onClick={handleEmail}
            >
              {email}
            </Button>
          </div>

          {/* Website */}
          <div className="flex items-center space-x-3">
            <Icon name="Globe" size={16} className="text-muted-foreground flex-shrink-0" />
            <Button 
              variant="link" 
              className="p-0 h-auto text-primary hover:text-primary/80"
              onClick={handleWebsite}
            >
              Visit website
            </Button>
          </div>
        </div>
      </div>
      {/* Description */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">About</h3>
        <div className="text-muted-foreground leading-relaxed">
          <p>
            {showFullDescription ? description : truncatedDescription}
          </p>
          {description?.length > 150 && (
            <Button
              variant="link"
              className="p-0 h-auto mt-2 text-primary hover:text-primary/80"
              onClick={() => setShowFullDescription(!showFullDescription)}
            >
              {showFullDescription ? 'Read less' : 'Read more'}
            </Button>
          )}
        </div>
      </div>
      {/* Map Integration */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground">Location</h3>
        <div className="w-full h-64 bg-muted rounded-lg overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title={name}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${coordinates?.lat},${coordinates?.lng}&z=14&output=embed`}
            className="border-0"
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessInfo;