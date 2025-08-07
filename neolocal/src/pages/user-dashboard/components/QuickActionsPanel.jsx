import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActionsPanel = ({ onNavigate }) => {
  const quickActions = [
    {
      id: 'create-listing',
      title: 'Create New Listing',
      description: 'Add a new business listing',
      icon: 'Plus',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      action: () => onNavigate('/create-edit-listing')
    },
    {
      id: 'profile-settings',
      title: 'Profile Settings',
      description: 'Update your account information',
      icon: 'User',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      action: () => console.log('Navigate to profile settings')
    },
    {
      id: 'payment-methods',
      title: 'Payment Methods',
      description: 'Manage billing and payments',
      icon: 'CreditCard',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      action: () => console.log('Navigate to payment methods')
    },
    {
      id: 'help-support',
      title: 'Help & Support',
      description: 'Get help with your listings',
      icon: 'HelpCircle',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      action: () => console.log('Navigate to help center')
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="font-semibold text-card-foreground mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-smooth text-left"
          >
            <div className={`p-2 rounded-lg ${action?.bgColor}`}>
              <Icon name={action?.icon} size={18} className={action?.color} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium text-card-foreground text-sm">
                {action?.title}
              </p>
              <p className="text-xs text-muted-foreground">
                {action?.description}
              </p>
            </div>
            
            <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          </button>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-sm font-medium text-card-foreground">Pro Tip</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Listings with high-quality images get 3x more views. Upload professional photos to boost your visibility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsPanel;