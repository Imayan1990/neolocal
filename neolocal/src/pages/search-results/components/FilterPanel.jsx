import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFiltersChange, 
  activeFilterCount = 0,
  className = '' 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = [
    { id: 'restaurants', label: 'Restaurants', count: 245 },
    { id: 'retail', label: 'Retail & Shopping', count: 189 },
    { id: 'health', label: 'Health & Wellness', count: 156 },
    { id: 'automotive', label: 'Automotive', count: 98 },
    { id: 'beauty', label: 'Beauty & Spa', count: 87 },
    { id: 'fitness', label: 'Fitness & Gym', count: 76 },
    { id: 'professional', label: 'Professional Services', count: 134 },
    { id: 'entertainment', label: 'Entertainment', count: 65 }
  ];

  const priceRanges = [
    { id: '$', label: 'Budget ($)', count: 312 },
    { id: '$$', label: 'Moderate ($$)', count: 198 },
    { id: '$$$', label: 'Expensive ($$$)', count: 89 },
    { id: '$$$$', label: 'Very Expensive ($$$$)', count: 34 }
  ];

  const ratings = [
    { id: '4+', label: '4+ Stars', count: 456 },
    { id: '3+', label: '3+ Stars', count: 623 },
    { id: '2+', label: '2+ Stars', count: 712 },
    { id: '1+', label: '1+ Stars', count: 733 }
  ];

  const handleCategoryChange = (categoryId, checked) => {
    const updatedCategories = checked 
      ? [...localFilters?.categories, categoryId]
      : localFilters?.categories?.filter(id => id !== categoryId);
    
    const newFilters = { ...localFilters, categories: updatedCategories };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handlePriceChange = (priceId, checked) => {
    const updatedPrices = checked 
      ? [...localFilters?.priceRanges, priceId]
      : localFilters?.priceRanges?.filter(id => id !== priceId);
    
    const newFilters = { ...localFilters, priceRanges: updatedPrices };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleRatingChange = (ratingId) => {
    const newFilters = { ...localFilters, rating: ratingId };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleRadiusChange = (e) => {
    const newFilters = { ...localFilters, radius: parseInt(e?.target?.value) };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleOpenNowChange = (checked) => {
    const newFilters = { ...localFilters, openNow: checked };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      categories: [],
      priceRanges: [],
      rating: '',
      radius: 25,
      openNow: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const panelContent = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <h2 className="text-lg font-semibold text-foreground">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {activeFilterCount > 0 && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              Clear All
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
            <Icon name="X" size={20} />
          </Button>
        </div>
      </div>

      {/* Filter Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Location & Radius */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Distance</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Within {localFilters?.radius} miles</span>
              <span className="text-foreground font-medium">{localFilters?.radius} mi</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={localFilters?.radius}
              onChange={handleRadiusChange}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1 mi</span>
              <span>50 mi</span>
            </div>
          </div>
        </div>

        {/* Open Now */}
        <div className="space-y-3">
          <Checkbox
            label="Open Now"
            checked={localFilters?.openNow}
            onChange={(e) => handleOpenNowChange(e?.target?.checked)}
          />
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Categories</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {categories?.map((category) => (
              <div key={category?.id} className="flex items-center justify-between">
                <Checkbox
                  label={category?.label}
                  checked={localFilters?.categories?.includes(category?.id)}
                  onChange={(e) => handleCategoryChange(category?.id, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">({category?.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Price Range</h3>
          <div className="space-y-2">
            {priceRanges?.map((price) => (
              <div key={price?.id} className="flex items-center justify-between">
                <Checkbox
                  label={price?.label}
                  checked={localFilters?.priceRanges?.includes(price?.id)}
                  onChange={(e) => handlePriceChange(price?.id, e?.target?.checked)}
                />
                <span className="text-xs text-muted-foreground">({price?.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="space-y-3">
          <h3 className="font-medium text-foreground">Rating</h3>
          <div className="space-y-2">
            {ratings?.map((rating) => (
              <label key={rating?.id} className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="rating"
                    value={rating?.id}
                    checked={localFilters?.rating === rating?.id}
                    onChange={() => handleRatingChange(rating?.id)}
                    className="w-4 h-4 text-primary bg-background border-border focus:ring-ring focus:ring-2"
                  />
                  <span className="text-sm text-foreground">{rating?.label}</span>
                </div>
                <span className="text-xs text-muted-foreground">({rating?.count})</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile overlay
  if (isOpen) {
    return (
      <>
        {/* Mobile Backdrop */}
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
        
        {/* Mobile Panel */}
        <div className={`fixed left-0 top-0 bottom-0 w-80 bg-background border-r border-border z-50 lg:hidden ${className}`}>
          {panelContent}
        </div>
        
        {/* Desktop Sidebar */}
        <div className={`hidden lg:block w-80 bg-background border-r border-border ${className}`}>
          {panelContent}
        </div>
      </>
    );
  }

  // Desktop sidebar (always visible)
  return (
    <div className={`hidden lg:block w-80 bg-background border-r border-border ${className}`}>
      {panelContent}
    </div>
  );
};

export default FilterPanel;