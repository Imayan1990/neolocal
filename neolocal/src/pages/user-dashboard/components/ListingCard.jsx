import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ListingCard = ({ listing, onEdit, onDuplicate, onDelete, onViewDetails }) => {
  const [showActions, setShowActions] = useState(false);

  const getStatusConfig = (status) => {
    switch (status) {
      case 'active':
        return {
          label: 'Active',
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle'
        };
      case 'pending':
        return {
          label: 'Pending',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'Clock'
        };
      case 'rejected':
        return {
          label: 'Rejected',
          color: 'text-destructive',
          bgColor: 'bg-destructive/10',
          icon: 'XCircle'
        };
      case 'expired':
        return {
          label: 'Expired',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'Calendar'
        };
      default:
        return {
          label: 'Draft',
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'FileText'
        };
    }
  };

  const statusConfig = getStatusConfig(listing?.status);

  const handleActionClick = (action, e) => {
    e?.stopPropagation();
    switch (action) {
      case 'edit':
        onEdit(listing?.id);
        break;
      case 'duplicate':
        onDuplicate(listing?.id);
        break;
      case 'delete':
        onDelete(listing?.id);
        break;
    }
    setShowActions(false);
  };

  return (
    <div
      className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-subtle transition-smooth cursor-pointer group"
      onClick={() => onViewDetails(listing?.id)}
    >
      <div className="relative">
        <div className="aspect-video overflow-hidden">
          <Image
            src={listing?.thumbnail}
            alt={listing?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Status Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full ${statusConfig?.bgColor} flex items-center space-x-1`}>
          <Icon name={statusConfig?.icon} size={12} className={statusConfig?.color} />
          <span className={`text-xs font-medium ${statusConfig?.color}`}>
            {statusConfig?.label}
          </span>
        </div>

        {/* Actions Menu */}
        <div className="absolute top-3 right-3">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="bg-background/80 backdrop-blur-sm hover:bg-background"
              onClick={(e) => {
                e?.stopPropagation();
                setShowActions(!showActions);
              }}
            >
              <Icon name="MoreVertical" size={16} />
            </Button>
            
            {showActions && (
              <div className="absolute right-0 top-full mt-1 w-40 bg-popover border border-border rounded-md shadow-prominent z-50">
                <button
                  onClick={(e) => handleActionClick('edit', e)}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-smooth"
                >
                  <Icon name="Edit" size={14} />
                  <span>Edit</span>
                </button>
                <button
                  onClick={(e) => handleActionClick('duplicate', e)}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-smooth"
                >
                  <Icon name="Copy" size={14} />
                  <span>Duplicate</span>
                </button>
                <button
                  onClick={(e) => handleActionClick('delete', e)}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-smooth"
                >
                  <Icon name="Trash2" size={14} />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2">
          {listing?.title}
        </h3>
        
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} />
            <span>{listing?.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={14} />
            <span>{listing?.views} views</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Updated {listing?.updatedAt}
          </span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-warning fill-current" />
            <span className="text-sm font-medium">{listing?.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;