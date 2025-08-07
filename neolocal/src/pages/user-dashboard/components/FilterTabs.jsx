import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterTabs = ({ activeFilter, onFilterChange, counts }) => {
  const filters = [
    {
      id: 'all',
      label: 'All Listings',
      icon: 'List',
      count: counts?.all
    },
    {
      id: 'active',
      label: 'Active',
      icon: 'CheckCircle',
      count: counts?.active
    },
    {
      id: 'pending',
      label: 'Pending',
      icon: 'Clock',
      count: counts?.pending
    },
    {
      id: 'expired',
      label: 'Expired',
      icon: 'Calendar',
      count: counts?.expired
    }
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters?.map((filter) => (
        <button
          key={filter?.id}
          onClick={() => onFilterChange(filter?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth ${
            activeFilter === filter?.id
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
          }`}
        >
          <Icon name={filter?.icon} size={16} />
          <span>{filter?.label}</span>
          {filter?.count > 0 && (
            <span
              className={`px-2 py-0.5 rounded-full text-xs ${
                activeFilter === filter?.id
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-background text-foreground'
              }`}
            >
              {filter?.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;