import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SearchAndSort = ({ onSearch, onSort, searchQuery, sortBy }) => {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery || '');

  const sortOptions = [
    { value: 'updated_desc', label: 'Recently Updated' },
    { value: 'created_desc', label: 'Newest First' },
    { value: 'title_asc', label: 'Title A-Z' },
    { value: 'title_desc', label: 'Title Z-A' },
    { value: 'views_desc', label: 'Most Views' },
    { value: 'rating_desc', label: 'Highest Rated' }
  ];

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    onSearch(localSearchQuery);
  };

  const handleSearchClear = () => {
    setLocalSearchQuery('');
    onSearch('');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      {/* Search Input */}
      <div className="flex-1">
        <form onSubmit={handleSearchSubmit} className="relative">
          <div className="relative">
            <Icon 
              name="Search" 
              size={18} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              type="text"
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e?.target?.value)}
              placeholder="Search your listings..."
              className="w-full pl-10 pr-10 py-2 bg-background border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
            />
            {localSearchQuery && (
              <button
                type="button"
                onClick={handleSearchClear}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Icon name="X" size={16} />
              </button>
            )}
          </div>
        </form>
      </div>
      {/* Sort Dropdown */}
      <div className="w-full sm:w-48">
        <Select
          options={sortOptions}
          value={sortBy}
          onChange={onSort}
          placeholder="Sort by..."
        />
      </div>
      {/* View Toggle */}
      <div className="flex items-center bg-muted rounded-lg p-1">
        <button
          className="flex items-center justify-center w-8 h-8 rounded-md bg-background text-foreground shadow-sm"
          title="Grid View"
        >
          <Icon name="Grid3X3" size={16} />
        </button>
        <button
          className="flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground transition-smooth"
          title="List View"
        >
          <Icon name="List" size={16} />
        </button>
      </div>
    </div>
  );
};

export default SearchAndSort;