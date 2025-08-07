import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import SearchBar from './SearchBar';
import UserMenu from './UserMenu';
import NotificationIndicator from './NotificationIndicator';

const Header = ({ currentUser = null, onNavigate = () => {} }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      label: 'Discover',
      path: '/3d-landing-page',
      icon: 'Globe',
      tooltip: 'Explore businesses in 3D',
      requiredRole: null
    },
    {
      label: 'Dashboard',
      path: '/user-dashboard',
      icon: 'LayoutDashboard',
      tooltip: 'Manage your business',
      requiredRole: 'business_owner'
    },
    {
      label: 'Create Listing',
      path: '/create-edit-listing',
      icon: 'Plus',
      tooltip: 'Add new business listing',
      requiredRole: 'business_owner'
    },
    {
      label: 'Admin',
      path: '/admin-dashboard',
      icon: 'Shield',
      tooltip: 'Platform management',
      requiredRole: 'admin'
    }
  ];

  const filteredNavItems = navigationItems?.filter(item => {
    if (!item?.requiredRole) return true;
    if (!currentUser) return false;
    return currentUser?.role === item?.requiredRole || currentUser?.role === 'admin';
  });

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const handleNavigation = (path) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-100 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="flex h-16 items-center px-4 lg:px-6">
        {/* Logo */}
        <Link 
          to="/3d-landing-page" 
          className="flex items-center space-x-2 mr-6"
          onClick={() => handleNavigation('/3d-landing-page')}
        >
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-primary-foreground"
              fill="currentColor"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-inter font-semibold text-lg text-foreground">
            NeoLocal
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 flex-1">
          {filteredNavItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`relative flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth hover:bg-muted ${
                isActivePath(item?.path)
                  ? 'text-primary bg-muted' :'text-muted-foreground hover:text-foreground'
              }`}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
              {item?.path === '/admin-dashboard' && (
                <NotificationIndicator count={3} />
              )}
            </Link>
          ))}
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center mx-4 flex-1 max-w-md">
          <SearchBar onSearch={(query) => handleNavigation(`/search-results?q=${query}`)} />
        </div>

        {/* Desktop User Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {currentUser ? (
            <UserMenu currentUser={currentUser} />
          ) : (
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
              <Button variant="default" size="sm">
                Sign Up
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden ml-auto"
          onClick={toggleMobileMenu}
        >
          <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
        </Button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <SearchBar 
              onSearch={(query) => {
                handleNavigation(`/search-results?q=${query}`);
                setIsMobileMenuOpen(false);
              }}
              className="w-full"
            />

            {/* Mobile Navigation */}
            <nav className="space-y-2">
              {filteredNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-muted' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                  {item?.path === '/admin-dashboard' && (
                    <NotificationIndicator count={3} />
                  )}
                </Link>
              ))}
            </nav>

            {/* Mobile User Section */}
            <div className="pt-4 border-t border-border">
              {currentUser ? (
                <UserMenu currentUser={currentUser} isMobile />
              ) : (
                <div className="space-y-2">
                  <Button variant="ghost" fullWidth>
                    Sign In
                  </Button>
                  <Button variant="default" fullWidth>
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;