import React from 'react';

const NotificationIndicator = ({ count = 0, showDot = false, className = '' }) => {
  if (!count && !showDot) return null;

  return (
    <div className={`relative ${className}`}>
      {count > 0 ? (
        <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] bg-destructive text-destructive-foreground text-xs font-medium rounded-full px-1">
          {count > 99 ? '99+' : count}
        </span>
      ) : showDot ? (
        <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full"></span>
      ) : null}
    </div>
  );
};

export default NotificationIndicator;