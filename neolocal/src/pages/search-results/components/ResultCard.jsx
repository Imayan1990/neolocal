import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ResultCard = ({ business, onSave, onShare, className = '' }) => {
  const [isSaved, setIsSaved] = useState(business?.isSaved || false);
  const navigate = useNavigate();

  const handleSave = (e) => {
    e?.stopPropagation();
    setIsSaved(!isSaved);
    onSave(business?.id, !isSaved);
  };

  const handleShare = (e) => {
    e?.stopPropagation();
    onShare(business);
  };

  const handleContact = (e) => {
    e?.stopPropagation();
    window.open(`tel:${business?.phone}`, '_self');
  };

  const handleCardClick = () => {
    navigate('/listing-detail-view', { state: { businessId: business?.id } });
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars?.push(
        <Icon key={i} name="Star" size={14} className="text-amber-400 fill-current" />
      );
    }

    if (hasHalfStar) {
      stars?.push(
        <Icon key="half" name="Star" size={14} className="text-amber-400 fill-current opacity-50" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars?.push(
        <Icon key={`empty-${i}`} name="Star" size={14} className="text-gray-300" />
      );
    }

    return stars;
  };

  const getPriceIndicator = (priceRange) => {
    return '$'?.repeat(priceRange);
  };

  return (
    <div 
      className={`bg-card border border-border rounded-lg overflow-hidden hover:shadow-prominent transition-smooth cursor-pointer group ${className}`}
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={business?.image}
          alt={business?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Status Badge */}
        {business?.isOpen && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-success text-success-foreground text-xs font-medium rounded-full">
            Open Now
          </div>
        )}
        
        {/* Save Button */}
        <button
          onClick={handleSave}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-smooth ${
            isSaved 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-white/90 text-gray-600 hover:bg-white'
          }`}
        >
          <Icon name={isSaved ? "Heart" : "Heart"} size={16} className={isSaved ? "fill-current" : ""} />
        </button>
      </div>
      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-lg truncate group-hover:text-primary transition-smooth">
              {business?.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {business?.category}
            </p>
          </div>
          <div className="flex items-center space-x-1 ml-2">
            <span className="text-sm font-medium text-foreground">{business?.rating}</span>
            <div className="flex items-center">
              {renderStars(business?.rating)}
            </div>
            <span className="text-xs text-muted-foreground">({business?.reviewCount})</span>
          </div>
        </div>

        {/* Location & Distance */}
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} />
            <span>{business?.distance} miles away</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Icon name="DollarSign" size={14} />
            <span>{getPriceIndicator(business?.priceRange)}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {business?.description}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2">
          <Button 
            variant="default" 
            size="sm" 
            className="flex-1"
            onClick={handleCardClick}
          >
            View Details
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={handleContact}
            title="Call Business"
          >
            <Icon name="Phone" size={16} />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={handleShare}
            title="Share Business"
          >
            <Icon name="Share2" size={16} />
          </Button>
        </div>

        {/* Quick Info Tags */}
        {business?.features && business?.features?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {business?.features?.slice(0, 3)?.map((feature, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
              >
                {feature}
              </span>
            ))}
            {business?.features?.length > 3 && (
              <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">
                +{business?.features?.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;