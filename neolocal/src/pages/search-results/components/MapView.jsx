import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ businesses, onBusinessSelect, className = '' }) => {
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  const handleMarkerClick = (business) => {
    setSelectedBusiness(business);
    onBusinessSelect(business);
  };

  const closeInfoWindow = () => {
    setSelectedBusiness(null);
  };

  // Mock coordinates for demonstration
  const centerLat = 40.7128;
  const centerLng = -74.0060;

  return (
    <div className={`relative w-full h-full bg-muted rounded-lg overflow-hidden ${className}`}>
      {/* Map Container */}
      <div className="w-full h-full relative">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Business Locations Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${centerLat},${centerLng}&z=12&output=embed`}
          className="border-0"
        />

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2">
          <Button
            variant="outline"
            size="icon"
            className="bg-background/90 backdrop-blur"
            title="Zoom In"
          >
            <Icon name="Plus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-background/90 backdrop-blur"
            title="Zoom Out"
          >
            <Icon name="Minus" size={16} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="bg-background/90 backdrop-blur"
            title="My Location"
          >
            <Icon name="Navigation" size={16} />
          </Button>
        </div>

        {/* Business Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {businesses?.slice(0, 10)?.map((business, index) => {
            // Mock positioning for demonstration
            const left = 20 + (index % 4) * 20;
            const top = 20 + Math.floor(index / 4) * 25;
            
            return (
              <div
                key={business?.id}
                className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: `${top}%` }}
                onClick={() => handleMarkerClick(business)}
              >
                {/* Map Pin */}
                <div className={`relative ${selectedBusiness?.id === business?.id ? 'z-20' : 'z-10'}`}>
                  <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold transition-transform hover:scale-110 ${
                    business?.priceRange === 1 ? 'bg-green-500' :
                    business?.priceRange === 2 ? 'bg-yellow-500' :
                    business?.priceRange === 3 ? 'bg-orange-500' : 'bg-red-500'
                  }`}>
                    ${business?.priceRange}
                  </div>
                  
                  {/* Info Window */}
                  {selectedBusiness?.id === business?.id && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 bg-background border border-border rounded-lg shadow-prominent p-3">
                      <button
                        onClick={(e) => {
                          e?.stopPropagation();
                          closeInfoWindow();
                        }}
                        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
                      >
                        <Icon name="X" size={14} />
                      </button>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold text-foreground text-sm">{business?.name}</h4>
                        <p className="text-xs text-muted-foreground">{business?.category}</p>
                        
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center">
                            {[...Array(5)]?.map((_, i) => (
                              <Icon
                                key={i}
                                name="Star"
                                size={12}
                                className={i < Math.floor(business?.rating) ? 'text-amber-400 fill-current' : 'text-gray-300'}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {business?.rating} ({business?.reviewCount})
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {business?.distance} miles away
                          </span>
                          <Button size="xs" onClick={() => onBusinessSelect(business)}>
                            View Details
                          </Button>
                        </div>
                      </div>
                      
                      {/* Arrow */}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-border"></div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur border border-border rounded-lg p-3">
          <h5 className="text-xs font-semibold text-foreground mb-2">Price Range</h5>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">$ - Budget</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">$$ - Moderate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">$$$ - Expensive</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-xs text-muted-foreground">$$$$ - Very Expensive</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;