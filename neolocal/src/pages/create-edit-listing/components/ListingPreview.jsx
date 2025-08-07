import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ListingPreview = ({ formData, isVisible, onClose }) => {
  if (!isVisible) return null;

  const primaryImage = (formData?.images || [])?.find(img => img?.isPrimary) || (formData?.images || [])?.[0];
  const businessHours = formData?.businessHours || {};
  const services = formData?.services || [];

  const formatBusinessHours = () => {
    const today = new Date()?.toLocaleLowerCase()?.slice(0, 3);
    const todayKey = `${today}day`;
    const todayHours = businessHours?.[todayKey];
    
    if (todayHours && todayHours?.isOpen) {
      return `Open today: ${formatTime(todayHours?.openTime)} - ${formatTime(todayHours?.closeTime)}`;
    }
    return 'Closed today';
  };

  const formatTime = (time) => {
    if (!time) return '';
    const [hours, minutes] = time?.split(':');
    const date = new Date();
    date?.setHours(parseInt(hours), parseInt(minutes));
    return date?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const getPriceRangeDisplay = (range) => {
    const ranges = {
      '$': 'Budget Friendly',
      '$$': 'Moderate',
      '$$$': 'Expensive',
      '$$$$': 'Very Expensive'
    };
    return ranges?.[range] || range;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-200 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg shadow-prominent max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Listing Preview</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Preview Content */}
        <div className="p-6 space-y-6">
          {/* Hero Image */}
          {primaryImage && (
            <div className="aspect-video rounded-lg overflow-hidden">
              <Image
                src={primaryImage?.url}
                alt={formData?.businessName}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Business Info */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {formData?.businessName || 'Business Name'}
                </h1>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="MapPin" size={16} />
                    <span>{formData?.city}, {formData?.state}</span>
                  </span>
                  {formData?.priceRange && (
                    <span className="flex items-center space-x-1">
                      <Icon name="DollarSign" size={16} />
                      <span>{getPriceRangeDisplay(formData?.priceRange)}</span>
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5]?.map((star) => (
                    <Icon key={star} name="Star" size={16} className="text-amber-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(4.8)</span>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="Clock" size={16} className="text-muted-foreground" />
              <span className="text-success font-medium">{formatBusinessHours()}</span>
            </div>

            {/* Description */}
            {formData?.description && (
              <div>
                <h3 className="font-semibold text-foreground mb-2">About</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {formData?.description}
                </p>
              </div>
            )}

            {/* Services */}
            {services?.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-2">Services & Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {services?.map((service) => (
                    <span
                      key={service}
                      className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData?.phone && (
                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={16} className="text-muted-foreground" />
                  <span className="text-foreground">{formData?.phone}</span>
                </div>
              )}
              {formData?.email && (
                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={16} className="text-muted-foreground" />
                  <span className="text-foreground">{formData?.email}</span>
                </div>
              )}
              {formData?.website && (
                <div className="flex items-center space-x-3">
                  <Icon name="Globe" size={16} className="text-muted-foreground" />
                  <span className="text-primary">{formData?.website}</span>
                </div>
              )}
            </div>

            {/* Address */}
            {formData?.address && (
              <div className="flex items-start space-x-3">
                <Icon name="MapPin" size={16} className="text-muted-foreground mt-1" />
                <div className="text-foreground">
                  <div>{formData?.address}</div>
                  <div>{formData?.city}, {formData?.state} {formData?.zipCode}</div>
                  {formData?.locationNotes && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {formData?.locationNotes}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Special Offers */}
            {formData?.specialOffers && (
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Tag" size={16} className="text-accent" />
                  <span className="font-medium text-accent">Special Offer</span>
                </div>
                <p className="text-foreground">{formData?.specialOffers}</p>
              </div>
            )}

            {/* Image Gallery */}
            {formData?.images && formData?.images?.length > 1 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3">Photos</h3>
                <div className="grid grid-cols-3 gap-2">
                  {formData?.images?.slice(1, 7)?.map((image) => (
                    <div key={image?.id} className="aspect-square rounded-lg overflow-hidden">
                      <Image
                        src={image?.url}
                        alt={image?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {formData?.images?.length > 7 && (
                    <div className="aspect-square rounded-lg bg-muted flex items-center justify-center">
                      <span className="text-muted-foreground font-medium">
                        +{formData?.images?.length - 6} more
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/50">
          <p className="text-sm text-muted-foreground text-center">
            This is how your listing will appear to customers
          </p>
        </div>
      </div>
    </div>
  );
};

export default ListingPreview;