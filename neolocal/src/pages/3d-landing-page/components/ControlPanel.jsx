import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ControlPanel = ({ 
  onResetView, 
  onZoomIn, 
  onZoomOut, 
  filters, 
  onFilterChange,
  audioEnabled,
  onAudioToggle 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeFilters, setActiveFilters] = useState(0);

  const categories = [
    { id: 'restaurant', label: 'Restaurants', icon: 'Utensils', color: '#ef4444' },
    { id: 'retail', label: 'Retail', icon: 'ShoppingBag', color: '#3b82f6' },
    { id: 'service', label: 'Services', icon: 'Wrench', color: '#10b981' },
    { id: 'healthcare', label: 'Healthcare', icon: 'Heart', color: '#8b5cf6' },
    { id: 'entertainment', label: 'Entertainment', icon: 'Music', color: '#f59e0b' }
  ];

  const distanceOptions = [
    { id: '1', label: '1km', value: 1 },
    { id: '5', label: '5km', value: 5 },
    { id: '10', label: '10km', value: 10 },
    { id: 'all', label: 'All', value: null }
  ];

  const ratingOptions = [
    { id: '4+', label: '4+ Stars', value: 4 },
    { id: '3+', label: '3+ Stars', value: 3 },
    { id: 'all', label: 'All Ratings', value: null }
  ];

  // Count active filters
  useEffect(() => {
    let count = 0;
    if (filters?.categories?.length > 0) count++;
    if (filters?.distance !== null) count++;
    if (filters?.rating !== null) count++;
    setActiveFilters(count);
  }, [filters]);

  // Auto-hide panel on scroll (optional enhancement)
  useEffect(() => {
    let hideTimer;
    const showPanel = () => {
      setIsVisible(true);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!isExpanded) setIsVisible(false);
      }, 3000);
    };

    showPanel();
    window.addEventListener('mousemove', showPanel);
    window.addEventListener('wheel', showPanel);

    return () => {
      window.removeEventListener('mousemove', showPanel);
      window.removeEventListener('wheel', showPanel);
      clearTimeout(hideTimer);
    };
  }, [isExpanded]);

  const toggleCategory = (categoryId) => {
    const newCategories = filters?.categories?.includes(categoryId)
      ? filters?.categories?.filter(id => id !== categoryId)
      : [...filters?.categories, categoryId];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const clearAllFilters = () => {
    onFilterChange({ categories: [], distance: null, rating: null });
  };

  return (
    <div className={`fixed bottom-6 right-6 z-40 transition-all duration-500 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-70'
    }`}>
      {/* Enhanced Expanded Panel with glassmorphism */}
      {isExpanded && (
        <div className="mb-4 bg-background/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 w-80 transform transition-all duration-300 scale-100">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                <Icon name="Filter" size={16} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Smart Filters</h3>
                <p className="text-xs text-muted-foreground">
                  {activeFilters > 0 ? `${activeFilters} active filter${activeFilters > 1 ? 's' : ''}` : 'No filters applied'}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(false)}
              className="hover:bg-muted/50"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>

          {/* Enhanced Categories Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center">
              <Icon name="Grid3X3" size={14} className="mr-2" />
              Categories
            </h4>
            <div className="space-y-3">
              {categories?.map((category) => {
                const isSelected = filters?.categories?.includes(category?.id);
                return (
                  <label 
                    key={category?.id} 
                    className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all duration-200 group ${
                      isSelected 
                        ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20' :'hover:bg-muted/30 border border-transparent'
                    }`}
                  >
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleCategory(category?.id)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded-lg border-2 transition-all duration-200 ${
                        isSelected 
                          ? 'border-primary bg-gradient-to-r from-primary to-secondary' :'border-muted-foreground/30 group-hover:border-primary/50'
                      }`}>
                        {isSelected && (
                          <Icon name="Check" size={12} className="text-white absolute top-0.5 left-0.5" />
                        )}
                      </div>
                    </div>
                    <div 
                      className="w-3 h-3 rounded-full shadow-lg"
                      style={{ backgroundColor: category?.color }}
                    />
                    <span className="text-sm font-medium text-foreground flex-1">{category?.label}</span>
                    {isSelected && (
                      <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse" />
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Enhanced Distance Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center">
              <Icon name="MapPin" size={14} className="mr-2" />
              Distance Range
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {distanceOptions?.map((option) => {
                const isSelected = filters?.distance === option?.value;
                return (
                  <button
                    key={option?.id}
                    onClick={() => onFilterChange({ ...filters, distance: option?.value })}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden ${
                      isSelected
                        ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                    )}
                    <span className="relative">{option?.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Enhanced Rating Filter */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center">
              <Icon name="Star" size={14} className="mr-2" />
              Minimum Rating
            </h4>
            <div className="space-y-2">
              {ratingOptions?.map((option) => {
                const isSelected = filters?.rating === option?.value;
                return (
                  <button
                    key={option?.id}
                    onClick={() => onFilterChange({ ...filters, rating: option?.value })}
                    className={`w-full px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                        : 'bg-muted/50 text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                    }`}
                  >
                    <span>{option?.label}</span>
                    {isSelected && (
                      <Icon name="Check" size={14} className="text-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Enhanced Clear Filters */}
          {activeFilters > 0 && (
            <Button
              variant="outline"
              onClick={clearAllFilters}
              className="w-full bg-muted/20 hover:bg-destructive hover:text-destructive-foreground border-muted-foreground/20 hover:border-destructive transition-all duration-200"
            >
              <Icon name="X" size={14} className="mr-2" />
              Clear All Filters
            </Button>
          )}
        </div>
      )}
      
      {/* Enhanced Control Buttons */}
      <div className="bg-background/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-3 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5" />
        
        <div className="relative flex flex-col space-y-3">
          {/* 3D Controls Row */}
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomIn}
              title="Zoom In"
              className="hover:bg-primary/10 hover:text-primary transition-all duration-200 group"
            >
              <Icon name="ZoomIn" size={18} className="group-hover:scale-110 transition-transform" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomOut}
              title="Zoom Out"
              className="hover:bg-primary/10 hover:text-primary transition-all duration-200 group"
            >
              <Icon name="ZoomOut" size={18} className="group-hover:scale-110 transition-transform" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onResetView}
              title="Reset View"
              className="hover:bg-primary/10 hover:text-primary transition-all duration-200 group"
            >
              <Icon name="RotateCcw" size={18} className="group-hover:rotate-180 transition-transform duration-300" />
            </Button>
          </div>

          {/* Feature Controls Row */}
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(!isExpanded)}
              title="Filters"
              className={`transition-all duration-200 group relative ${
                isExpanded || activeFilters > 0 
                  ? 'bg-gradient-to-r from-primary/10 to-secondary/10 text-primary border border-primary/20' :'hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon name="Filter" size={18} className="group-hover:scale-110 transition-transform" />
              {activeFilters > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-white">{activeFilters}</span>
                </div>
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onAudioToggle}
              title={audioEnabled ? "Mute Audio" : "Enable Audio"}
              className={`transition-all duration-200 group ${
                audioEnabled 
                  ? 'bg-gradient-to-r from-accent/10 to-primary/10 text-accent border border-accent/20' :'hover:bg-accent/10 hover:text-accent'
              }`}
            >
              <Icon 
                name={audioEnabled ? "Volume2" : "VolumeX"} 
                size={18} 
                className="group-hover:scale-110 transition-transform" 
              />
              {audioEnabled && (
                <div className="absolute inset-0 rounded-lg border-2 border-accent/30 animate-ping" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;