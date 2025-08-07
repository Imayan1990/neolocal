import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ReviewsSection = ({ reviews = [], overallRating = 4.5, totalReviews = 127 }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);

  const mockReviews = [
    {
      id: 1,
      author: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      rating: 5,
      date: "2025-01-15",
      content: "Excellent service! The staff was incredibly professional and the results exceeded my expectations. I\'ll definitely be coming back and recommending this place to friends.",
      helpful: 12
    },
    {
      id: 2,
      author: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      rating: 4,
      date: "2025-01-10",
      content: "Great experience overall. The service was prompt and the quality was good. Only minor issue was the wait time, but it was worth it in the end.",
      helpful: 8
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      rating: 5,
      date: "2025-01-05",
      content: "Outstanding! This business truly cares about customer satisfaction. The attention to detail and personalized service made all the difference.",
      helpful: 15
    },
    {
      id: 4,
      author: "David Thompson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      rating: 3,
      date: "2024-12-28",
      content: "Decent service but room for improvement. The staff was friendly but the process took longer than expected. Good value for money though.",
      helpful: 5
    },
    {
      id: 5,
      author: "Lisa Wang",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      rating: 5,
      date: "2024-12-20",
      content: "Absolutely fantastic! From booking to completion, everything was seamless. The team went above and beyond to ensure I was satisfied with the service.",
      helpful: 20
    }
  ];

  const reviewData = reviews?.length > 0 ? reviews : mockReviews;
  const displayedReviews = showAllReviews ? reviewData : reviewData?.slice(0, 3);

  const ratingDistribution = {
    5: Math.round(totalReviews * 0.6),
    4: Math.round(totalReviews * 0.2),
    3: Math.round(totalReviews * 0.1),
    2: Math.round(totalReviews * 0.05),
    1: Math.round(totalReviews * 0.05)
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars?.push(
        <Icon
          key={i}
          name="Star"
          size={14}
          className={i <= rating ? "text-amber-400 fill-current" : "text-muted-foreground"}
        />
      );
    }
    return stars;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleWriteReview = () => {
    // In a real app, this would open a review modal or navigate to review page
    console.log('Open write review modal');
  };

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground mb-2">Customer Reviews</h3>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1">
              {renderStars(Math.round(overallRating))}
            </div>
            <span className="font-semibold text-foreground">{overallRating}</span>
            <span className="text-muted-foreground">({totalReviews} reviews)</span>
          </div>
        </div>
        <Button variant="default" onClick={handleWriteReview}>
          <Icon name="PenTool" size={16} className="mr-2" />
          Write Review
        </Button>
      </div>
      {/* Rating Distribution */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="font-medium text-foreground mb-3">Rating Distribution</h4>
        <div className="space-y-2">
          {[5, 4, 3, 2, 1]?.map((stars) => (
            <div key={stars} className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 w-16">
                <span className="text-sm text-foreground">{stars}</span>
                <Icon name="Star" size={12} className="text-amber-400 fill-current" />
              </div>
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className="bg-amber-400 h-2 rounded-full transition-all"
                  style={{ width: `${(ratingDistribution?.[stars] / totalReviews) * 100}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-8">
                {ratingDistribution?.[stars]}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Reviews List */}
      <div className="space-y-4">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Image
                src={review?.avatar}
                alt={review?.author}
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <div>
                    <h5 className="font-medium text-foreground">{review?.author}</h5>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {renderStars(review?.rating)}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(review?.date)}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {review?.content}
                </p>
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground transition-smooth">
                    <Icon name="ThumbsUp" size={14} />
                    <span>Helpful ({review?.helpful})</span>
                  </button>
                  <button className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                    Reply
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Show More/Less Button */}
      {reviewData?.length > 3 && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
          >
            {showAllReviews ? (
              <>
                <Icon name="ChevronUp" size={16} className="mr-2" />
                Show Less Reviews
              </>
            ) : (
              <>
                <Icon name="ChevronDown" size={16} className="mr-2" />
                Show All {reviewData?.length} Reviews
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewsSection;