import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ListingPreviewCard = ({ listing, onClose, onViewDetails }) => {
  if (!listing) return null;

  const getCategoryIcon = (category) => {
    const icons = {
      restaurant: 'Utensils',
      retail: 'ShoppingBag',
      service: 'Wrench',
      healthcare: 'Heart',
      entertainment: 'Music'
    };
    return icons?.[category] || 'MapPin';
  };

  const formatDistance = (distance) => {
    return distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance?.toFixed(1)}km`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-background border border-border rounded-lg shadow-prominent max-w-md w-full"
        onClick={(e) => e?.stopPropagation()}
      >
        {/* Header */}
        <div className="relative">
          <div className="h-48 overflow-hidden rounded-t-lg">
            <Image
              src={listing?.image}
              alt={listing?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-background transition-smooth"
          >
            <Icon name="X" size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-foreground mb-1">{listing?.name}</h3>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Icon name={getCategoryIcon(listing?.category)} size={14} />
                <span className="capitalize">{listing?.category}</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} className="text-accent fill-current" />
              <span className="text-sm font-medium">{listing?.rating}</span>
              <span className="text-xs text-muted-foreground">({listing?.reviews})</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {listing?.description}
          </p>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="MapPin" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{listing?.address}</span>
              <span className="text-accent font-medium">{formatDistance(listing?.distance)}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="Clock" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">
                {listing?.isOpen ? (
                  <span className="text-success">Open now</span>
                ) : (
                  <span className="text-destructive">Closed</span>
                )}
                {listing?.hours && ` • ${listing?.hours}`}
              </span>
            </div>

            {listing?.phone && (
              <div className="flex items-center space-x-2 text-sm">
                <Icon name="Phone" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">{listing?.phone}</span>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex space-x-2">
            <Button 
              variant="default" 
              onClick={() => onViewDetails(listing)}
              className="flex-1"
              iconName="ExternalLink"
              iconPosition="right"
            >
              View Details
            </Button>
            <Button 
              variant="outline" 
              iconName="Phone"
              size="icon"
            />
            <Button 
              variant="outline" 
              iconName="Navigation"
              size="icon"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingPreviewCard;