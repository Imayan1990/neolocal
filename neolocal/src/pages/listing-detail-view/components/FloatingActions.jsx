import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FloatingActions = ({ business = {} }) => {
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const {
    phone = "+1 (555) 123-4567",
    email = "contact@business.com",
    website = "https://business.com",
    address = "123 Main Street, City, State 12345",
    name = "Business Name"
  } = business;

  const handleCall = () => {
    window.location.href = `tel:${phone}`;
  };

  const handleMessage = () => {
    const message = `Hi, I found your business on NeoLocal and I'm interested in your services.`;
    window.location.href = `sms:${phone}?body=${encodeURIComponent(message)}`;
  };

  const handleDirections = () => {
    const query = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleWebsite = () => {
    window.open(website, '_blank', 'noopener,noreferrer');
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    // In a real app, this would save to user's favorites console.log(isSaved ?'Removed from favorites' : 'Added to favorites');
  };

  const handleShare = () => {
    setShowShareMenu(!showShareMenu);
  };

  const shareOptions = [
    {
      name: 'Copy Link',
      icon: 'Link',
      action: () => {
        navigator.clipboard?.writeText(window.location?.href);
        setShowShareMenu(false);
        // Show toast notification in real app
        console.log('Link copied to clipboard');
      }
    },
    {
      name: 'WhatsApp',
      icon: 'MessageCircle',
      action: () => {
        const text = `Check out ${name} on NeoLocal: ${window.location?.href}`;
        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
        setShowShareMenu(false);
      }
    },
    {
      name: 'Facebook',
      icon: 'Facebook',
      action: () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location?.href)}`, '_blank');
        setShowShareMenu(false);
      }
    },
    {
      name: 'Twitter',
      icon: 'Twitter',
      action: () => {
        const text = `Found this great business: ${name}`;
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location?.href)}`, '_blank');
        setShowShareMenu(false);
      }
    },
    {
      name: 'Email',
      icon: 'Mail',
      action: () => {
        const subject = `Check out ${name}`;
        const body = `I found this business on NeoLocal and thought you might be interested:\n\n${name}\n${window.location?.href}`;
        window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setShowShareMenu(false);
      }
    }
  ];

  return (
    <>
      {/* Desktop Floating Actions */}
      <div className="hidden lg:block fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
        <div className="flex flex-col space-y-3">
          <Button
            variant="default"
            size="icon"
            className="w-12 h-12 rounded-full shadow-prominent"
            onClick={handleCall}
            title="Call"
          >
            <Icon name="Phone" size={20} />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="w-12 h-12 rounded-full shadow-prominent"
            onClick={handleMessage}
            title="Message"
          >
            <Icon name="MessageSquare" size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow-prominent bg-background"
            onClick={handleDirections}
            title="Directions"
          >
            <Icon name="Navigation" size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow-prominent bg-background"
            onClick={handleWebsite}
            title="Website"
          >
            <Icon name="Globe" size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Sticky Bottom Actions */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="flex items-center justify-around px-4 py-3">
          <Button
            variant="ghost"
            size="sm"
            className="flex-col h-auto py-2"
            onClick={handleSave}
          >
            <Icon 
              name={isSaved ? "Heart" : "Heart"} 
              size={20} 
              className={isSaved ? "text-destructive fill-current" : ""} 
            />
            <span className="text-xs mt-1">{isSaved ? 'Saved' : 'Save'}</span>
          </Button>

          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              className="flex-col h-auto py-2"
              onClick={handleShare}
            >
              <Icon name="Share" size={20} />
              <span className="text-xs mt-1">Share</span>
            </Button>

            {/* Share Menu */}
            {showShareMenu && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-popover border border-border rounded-lg shadow-prominent p-2 min-w-48">
                <div className="grid grid-cols-1 gap-1">
                  {shareOptions?.map((option) => (
                    <button
                      key={option?.name}
                      onClick={option?.action}
                      className="flex items-center space-x-3 px-3 py-2 text-sm hover:bg-muted rounded-md transition-smooth"
                    >
                      <Icon name={option?.icon} size={16} />
                      <span>{option?.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="flex-col h-auto py-2"
            onClick={handleDirections}
          >
            <Icon name="Navigation" size={20} />
            <span className="text-xs mt-1">Directions</span>
          </Button>

          <Button
            variant="default"
            size="sm"
            className="px-6"
            onClick={handleCall}
          >
            <Icon name="Phone" size={16} className="mr-2" />
            Call
          </Button>
        </div>
      </div>
      {/* Overlay for share menu */}
      {showShareMenu && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setShowShareMenu(false)}
        />
      )}
    </>
  );
};

export default FloatingActions;