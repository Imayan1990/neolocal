import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ listings, filters }) => {
  const filteredListings = listings?.filter(listing => {
    // Apply category filter
    if (filters?.categories?.length > 0 && !filters?.categories?.includes(listing?.category)) {
      return false;
    }
    
    // Apply distance filter
    if (filters?.distance && listing?.distance > filters?.distance) {
      return false;
    }
    
    // Apply rating filter
    if (filters?.rating && listing?.rating < filters?.rating) {
      return false;
    }
    
    return true;
  });

  const stats = [
    {
      label: 'Businesses',
      value: filteredListings?.length,
      icon: 'Building2',
      color: 'text-primary'
    },
    {
      label: 'Categories',
      value: new Set(filteredListings.map(l => l.category))?.size,
      icon: 'Grid3X3',
      color: 'text-secondary'
    },
    {
      label: 'Open Now',
      value: filteredListings?.filter(l => l?.isOpen)?.length,
      icon: 'Clock',
      color: 'text-success'
    },
    {
      label: 'Top Rated',
      value: filteredListings?.filter(l => l?.rating >= 4.5)?.length,
      icon: 'Star',
      color: 'text-accent'
    }
  ];

  return (
    <div className="absolute top-4 left-4 z-30">
      <div className="bg-background/95 backdrop-blur border border-border rounded-lg shadow-subtle p-3">
        <div className="grid grid-cols-2 gap-3 min-w-64">
          {stats?.map((stat, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-muted ${stat?.color}`}>
                <Icon name={stat?.icon} size={16} />
              </div>
              <div>
                <p className="text-lg font-semibold text-foreground">{stat?.value}</p>
                <p className="text-xs text-muted-foreground">{stat?.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickStats;