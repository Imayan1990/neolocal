import React from 'react';
import Icon from '../../../components/AppIcon';

const AccountSummaryCards = ({ summaryData }) => {
  const cards = [
    {
      id: 'active-listings',
      title: 'Active Listings',
      value: summaryData?.activeListings,
      icon: 'Building2',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: '+2 this month',
      changeType: 'positive'
    },
    {
      id: 'total-views',
      title: 'Total Views',
      value: summaryData?.totalViews?.toLocaleString(),
      icon: 'Eye',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: '+15% vs last month',
      changeType: 'positive'
    },
    {
      id: 'pending-approvals',
      title: 'Pending Approvals',
      value: summaryData?.pendingApprovals,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      change: '2 awaiting review',
      changeType: 'neutral'
    },
    {
      id: 'monthly-revenue',
      title: 'Monthly Revenue',
      value: `$${summaryData?.monthlyRevenue?.toLocaleString()}`,
      icon: 'DollarSign',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      change: '+8% vs last month',
      changeType: 'positive'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards?.map((card) => (
        <div
          key={card?.id}
          className="bg-card border border-border rounded-lg p-6 hover:shadow-subtle transition-smooth"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg ${card?.bgColor}`}>
              <Icon name={card?.icon} size={20} className={card?.color} />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-card-foreground">{card?.value}</p>
              <p className="text-sm text-muted-foreground">{card?.title}</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                card?.changeType === 'positive' ?'text-success bg-success/10'
                  : card?.changeType === 'negative' ?'text-destructive bg-destructive/10' :'text-muted-foreground bg-muted'
              }`}
            >
              {card?.change}
            </span>
            {card?.changeType === 'positive' && (
              <Icon name="TrendingUp" size={14} className="text-success" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccountSummaryCards;