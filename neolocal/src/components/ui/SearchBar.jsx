import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';


const SearchBar = ({ onSearch = () => {}, className = '', placeholder = 'Search businesses, services...' }) => {
  const [query, setQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const mockSuggestions = [
    { id: 1, text: 'Restaurants near me', type: 'category', icon: 'Utensils' },
    { id: 2, text: 'Coffee shops', type: 'category', icon: 'Coffee' },
    { id: 3, text: 'Hair salons', type: 'category', icon: 'Scissors' },
    { id: 4, text: 'Auto repair', type: 'category', icon: 'Wrench' },
    { id: 5, text: 'Fitness centers', type: 'category', icon: 'Dumbbell' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef?.current && !containerRef?.current?.contains(event.target)) {
        setShowSuggestions(false);
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    
    if (value?.length > 0) {
      const filtered = mockSuggestions?.filter(suggestion =>
        suggestion?.text?.toLowerCase()?.includes(value?.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (query?.trim()) {
      onSearch(query?.trim());
      setShowSuggestions(false);
      setIsExpanded(false);
      inputRef?.current?.blur();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion?.text);
    onSearch(suggestion?.text);
    setShowSuggestions(false);
    setIsExpanded(false);
  };

  const handleFocus = () => {
    setIsExpanded(true);
    if (query?.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef?.current?.focus();
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground pointer-events-none z-10"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={handleFocus}
            placeholder={placeholder}
            className={`w-full pl-10 pr-10 py-2 bg-muted border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth ${
              isExpanded ? 'bg-background shadow-subtle' : ''
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            >
              <Icon name="X" size={16} />
            </button>
          )}
        </div>
      </form>
      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions?.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-prominent z-150 max-h-64 overflow-y-auto">
          {suggestions?.map((suggestion) => (
            <button
              key={suggestion?.id}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-smooth first:rounded-t-md last:rounded-b-md"
            >
              <Icon name={suggestion?.icon} size={16} className="text-muted-foreground" />
              <span className="text-sm text-popover-foreground">{suggestion?.text}</span>
              <span className="ml-auto text-xs text-muted-foreground capitalize">
                {suggestion?.type}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;