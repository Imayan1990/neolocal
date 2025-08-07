import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onAction }) => {
  const actions = [
    {
      id: 'bulk_approve',
      label: 'Bulk Approve',
      description: 'Approve multiple listings',
      icon: 'CheckCheck',
      color: 'text-success bg-success/10 hover:bg-success/20'
    },
    {
      id: 'export_data',
      label: 'Export Data',
      description: 'Download reports',
      icon: 'Download',
      color: 'text-primary bg-primary/10 hover:bg-primary/20'
    },
    {
      id: 'send_notifications',
      label: 'Send Notifications',
      description: 'Notify users',
      icon: 'Bell',
      color: 'text-secondary bg-secondary/10 hover:bg-secondary/20'
    },
    {
      id: 'system_settings',
      label: 'System Settings',
      description: 'Platform configuration',
      icon: 'Settings',
      color: 'text-muted-foreground bg-muted hover:bg-muted/80'
    },
    {
      id: 'user_management',
      label: 'User Management',
      description: 'Manage user accounts',
      icon: 'Users',
      color: 'text-accent bg-accent/10 hover:bg-accent/20'
    },
    {
      id: 'content_moderation',
      label: 'Content Review',
      description: 'Review flagged content',
      icon: 'Shield',
      color: 'text-warning bg-warning/10 hover:bg-warning/20'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-card-foreground">Quick Actions</h3>
          <Icon name="Zap" size={18} className="text-muted-foreground" />
        </div>
      </div>
      <div className="p-4 space-y-3">
        {actions?.map((action) => (
          <button
            key={action?.id}
            onClick={() => onAction(action?.id)}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-smooth ${action?.color}`}
          >
            <Icon name={action?.icon} size={18} />
            <div className="flex-1 text-left">
              <p className="text-sm font-medium">{action?.label}</p>
              <p className="text-xs opacity-80">{action?.description}</p>
            </div>
            <Icon name="ChevronRight" size={16} className="opacity-60" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;