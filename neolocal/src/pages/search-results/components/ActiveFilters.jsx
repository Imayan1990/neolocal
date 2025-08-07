import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActiveFilters = ({ filters, onRemoveFilter, onClearAll, className = '' }) => {
  const getActiveFilters = () => {
    const active = [];

    // Categories
    if (filters?.categories && filters?.categories?.length > 0) {
      filters?.categories?.forEach(category => {
        active?.push({
          type: 'category',
          value: category,
          label: category?.charAt(0)?.toUpperCase() + category?.slice(1)?.replace(/([A-Z])/g, ' $1'),
          key: `category-${category}`
        });
      });
    }

    // Price ranges
    if (filters?.priceRanges && filters?.priceRanges?.length > 0) {
      filters?.priceRanges?.forEach(price => {
        active?.push({
          type: 'price',
          value: price,
          label: `Price: ${price}`,
          key: `price-${price}`
        });
      });
    }

    // Rating
    if (filters?.rating) {
      active?.push({
        type: 'rating',
        value: filters?.rating,
        label: `${filters?.rating} Stars & Up`,
        key: `rating-${filters?.rating}`
      });
    }

    // Distance
    if (filters?.radius && filters?.radius !== 25) {
      active?.push({
        type: 'radius',
        value: filters?.radius,
        label: `Within ${filters?.radius} miles`,
        key: `radius-${filters?.radius}`
      });
    }

    // Open now
    if (filters?.openNow) {
      active?.push({
        type: 'openNow',
        value: true,
        label: 'Open Now',
        key: 'open-now'
      });
    }

    return active;
  };

  const activeFilters = getActiveFilters();

  if (activeFilters?.length === 0) {
    return null;
  }

  const handleRemoveFilter = (filter) => {
    onRemoveFilter(filter?.type, filter?.value);
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="text-sm font-medium text-foreground">Active Filters:</span>
      {activeFilters?.map((filter) => (
        <div
          key={filter?.key}
          className="flex items-center space-x-1 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm"
        >
          <span>{filter?.label}</span>
          <button
            onClick={() => handleRemoveFilter(filter)}
            className="ml-1 hover:bg-primary/20 rounded-full p-0.5 transition-smooth"
            title={`Remove ${filter?.label} filter`}
          >
            <Icon name="X" size={12} />
          </button>
        </div>
      ))}
      {activeFilters?.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      )}
    </div>
  );
};

export default ActiveFilters;