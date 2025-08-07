import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const FlaggedContentAlerts = ({ flaggedItems, onReview, onDismiss }) => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'high': return 'text-warning bg-warning/10 border-warning/20';
      case 'medium': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      default: return 'Flag';
    }
  };

  const getReasonLabel = (reason) => {
    const reasons = {
      'inappropriate_content': 'Inappropriate Content',
      'spam': 'Spam',
      'fake_listing': 'Fake Listing',
      'copyright': 'Copyright Violation',
      'harassment': 'Harassment',
      'misleading_info': 'Misleading Information'
    };
    return reasons?.[reason] || reason;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-card-foreground">Flagged Content</h3>
            {flaggedItems?.length > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 bg-destructive text-destructive-foreground text-xs font-medium rounded-full">
                {flaggedItems?.length}
              </span>
            )}
          </div>
          <Icon name="Flag" size={18} className="text-muted-foreground" />
        </div>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {flaggedItems?.length === 0 ? (
          <div className="p-6 text-center">
            <Icon name="CheckCircle" size={32} className="text-success mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No flagged content to review</p>
          </div>
        ) : (
          flaggedItems?.map((item) => (
            <div key={item?.id} className="p-4 border-b border-border last:border-b-0">
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg border ${getSeverityColor(item?.severity)}`}>
                  <Icon name={getSeverityIcon(item?.severity)} size={14} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-sm font-medium text-card-foreground truncate">
                          {item?.title}
                        </h4>
                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getSeverityColor(item?.severity)}`}>
                          {item?.severity}
                        </span>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2">
                        Reason: {getReasonLabel(item?.reason)}
                      </p>
                      
                      <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="User" size={12} />
                          <span>{item?.reportedBy}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{item?.timeAgo}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Flag" size={12} />
                          <span>{item?.reportCount} reports</span>
                        </div>
                      </div>
                      
                      {item?.preview && (
                        <div className="flex items-center space-x-2 mt-2 p-2 bg-muted/50 rounded-md">
                          {item?.preview?.type === 'image' && (
                            <div className="w-8 h-8 rounded overflow-hidden bg-muted">
                              <Image
                                src={item?.preview?.url}
                                alt="Content preview"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-muted-foreground truncate">
                              {item?.preview?.description}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onReview(item?.id)}
                    >
                      Review
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="X"
                      onClick={() => onDismiss(item?.id)}
                    >
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {flaggedItems?.length > 0 && (
        <div className="p-4 border-t border-border">
          <Button variant="outline" fullWidth size="sm">
            View All Flagged Content
          </Button>
        </div>
      )}
    </div>
  );
};

export default FlaggedContentAlerts;