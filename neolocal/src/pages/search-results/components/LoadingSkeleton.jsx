import React from 'react';

const LoadingSkeleton = ({ count = 6, className = '' }) => {
  return (
    <div className={`space-y-6 ${className}`}>
      {[...Array(count)]?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
          {/* Image Skeleton */}
          <div className="h-48 bg-muted"></div>
          
          {/* Content Skeleton */}
          <div className="p-4 space-y-3">
            {/* Title and Rating */}
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
              <div className="flex items-center space-x-1 ml-2">
                <div className="h-4 bg-muted rounded w-8"></div>
                <div className="flex space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <div key={i} className="w-3 h-3 bg-muted rounded"></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Location and Price */}
            <div className="flex items-center space-x-4">
              <div className="h-4 bg-muted rounded w-24"></div>
              <div className="h-4 bg-muted rounded w-16"></div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <div className="h-8 bg-muted rounded flex-1"></div>
              <div className="h-8 w-8 bg-muted rounded"></div>
              <div className="h-8 w-8 bg-muted rounded"></div>
            </div>

            {/* Tags */}
            <div className="flex space-x-2">
              <div className="h-6 bg-muted rounded w-16"></div>
              <div className="h-6 bg-muted rounded w-20"></div>
              <div className="h-6 bg-muted rounded w-12"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;