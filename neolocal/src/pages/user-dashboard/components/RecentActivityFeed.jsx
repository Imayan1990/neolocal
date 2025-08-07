import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'listing_approved':
        return { name: 'CheckCircle', color: 'text-success' };
      case 'listing_rejected':
        return { name: 'XCircle', color: 'text-destructive' };
      case 'listing_viewed':
        return { name: 'Eye', color: 'text-primary' };
      case 'listing_updated':
        return { name: 'Edit', color: 'text-accent' };
      case 'payment_received':
        return { name: 'DollarSign', color: 'text-success' };
      case 'message_received':
        return { name: 'MessageCircle', color: 'text-secondary' };
      default:
        return { name: 'Bell', color: 'text-muted-foreground' };
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-smooth">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Activity" size={48} className="text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">No recent activity</p>
          </div>
        ) : (
          activities?.map((activity) => {
            const iconConfig = getActivityIcon(activity?.type);
            
            return (
              <div key={activity?.id} className="flex items-start space-x-3">
                <div className={`p-2 rounded-full bg-muted ${iconConfig?.color}`}>
                  <Icon name={iconConfig?.name} size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-card-foreground mb-1">
                    {activity?.message}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                    <span>{formatTimeAgo(activity?.timestamp)}</span>
                    {activity?.listingTitle && (
                      <>
                        <span>•</span>
                        <span className="truncate">{activity?.listingTitle}</span>
                      </>
                    )}
                  </div>
                </div>
                {activity?.unread && (
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                )}
              </div>
            );
          })
        )}
      </div>
      {activities?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <button className="w-full text-sm text-primary hover:text-primary/80 transition-smooth">
            Mark all as read
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentActivityFeed;