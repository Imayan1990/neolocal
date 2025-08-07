import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import Image from '../AppImage';


const UserMenu = ({ currentUser, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef?.current && !menuRef?.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (!isMobile) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMobile]);

  const menuItems = [
    {
      label: 'Profile',
      icon: 'User',
      action: () => console.log('Navigate to profile'),
      show: true
    },
    {
      label: 'My Listings',
      icon: 'Building2',
      action: () => console.log('Navigate to listings'),
      show: currentUser?.role === 'business_owner' || currentUser?.role === 'admin'
    },
    {
      label: 'Analytics',
      icon: 'BarChart3',
      action: () => console.log('Navigate to analytics'),
      show: currentUser?.role === 'business_owner' || currentUser?.role === 'admin'
    },
    {
      label: 'Settings',
      icon: 'Settings',
      action: () => console.log('Navigate to settings'),
      show: true
    },
    {
      label: 'Help & Support',
      icon: 'HelpCircle',
      action: () => console.log('Navigate to help'),
      show: true
    },
    {
      label: 'Sign Out',
      icon: 'LogOut',
      action: () => console.log('Sign out user'),
      show: true,
      isDanger: true
    }
  ];

  const visibleItems = menuItems?.filter(item => item?.show);

  const handleItemClick = (item) => {
    item?.action();
    if (!isMobile) {
      setIsOpen(false);
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  if (isMobile) {
    return (
      <div className="space-y-2">
        <div className="flex items-center space-x-3 px-3 py-2 bg-muted rounded-md">
          <div className="relative">
            <Image
              src={currentUser?.avatar || '/assets/images/no_image.png'}
              alt={currentUser?.name || 'User'}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success border-2 border-background rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {currentUser?.name || 'User Name'}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {currentUser?.email || 'user@example.com'}
            </p>
          </div>
        </div>
        <div className="space-y-1">
          {visibleItems?.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(item)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                item?.isDanger
                  ? 'text-destructive hover:bg-destructive/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={toggleMenu}
        className="flex items-center space-x-2 p-1 rounded-full hover:bg-muted transition-smooth"
      >
        <div className="relative">
          <Image
            src={currentUser?.avatar || '/assets/images/no_image.png'}
            alt={currentUser?.name || 'User'}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success border-2 border-background rounded-full"></div>
        </div>
        <Icon 
          name="ChevronDown" 
          size={14} 
          className={`text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-md shadow-prominent z-150">
          <div className="p-3 border-b border-border">
            <div className="flex items-center space-x-3">
              <Image
                src={currentUser?.avatar || '/assets/images/no_image.png'}
                alt={currentUser?.name || 'User'}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-popover-foreground truncate">
                  {currentUser?.name || 'User Name'}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentUser?.email || 'user@example.com'}
                </p>
              </div>
            </div>
          </div>
          
          <div className="py-1">
            {visibleItems?.map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item)}
                className={`w-full flex items-center space-x-3 px-3 py-2 text-sm transition-smooth ${
                  item?.isDanger
                    ? 'text-destructive hover:bg-destructive/10' :'text-popover-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserMenu;