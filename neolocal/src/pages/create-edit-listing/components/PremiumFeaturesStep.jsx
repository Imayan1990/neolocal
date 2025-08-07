import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const PremiumFeaturesStep = ({ formData, updateFormData, onNext, onPrevious, onSubmit }) => {
  const [selectedFeatures, setSelectedFeatures] = useState(formData?.premiumFeatures || []);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const premiumFeatures = [
    {
      id: 'featured_listing',
      name: 'Featured Listing',
      description: 'Appear at the top of search results with a special badge',
      price: 29.99,
      duration: 'per month',
      icon: 'Star',
      benefits: [
        'Priority placement in search results',
        'Featured badge on your listing',
        '3x more visibility than standard listings'
      ]
    },
    {
      id: 'premium_photos',
      name: 'Premium Photo Package',
      description: 'Professional photo editing and unlimited image uploads',
      price: 19.99,
      duration: 'one-time',
      icon: 'Camera',
      benefits: [
        'Unlimited photo uploads',
        'Professional photo enhancement',
        'Custom photo gallery layouts'
      ]
    },
    {
      id: 'analytics_pro',
      name: 'Analytics Pro',
      description: 'Detailed insights about your listing performance',
      price: 15.99,
      duration: 'per month',
      icon: 'BarChart3',
      benefits: [
        'Detailed visitor analytics',
        'Customer engagement metrics',
        'Performance comparison reports'
      ]
    },
    {
      id: 'social_boost',
      name: 'Social Media Boost',
      description: 'Automatic sharing to social media platforms',
      price: 12.99,
      duration: 'per month',
      icon: 'Share2',
      benefits: [
        'Auto-post to Facebook & Instagram',
        'Social media content templates',
        'Engagement tracking'
      ]
    }
  ];

  const handleFeatureToggle = (featureId, isSelected) => {
    const updatedFeatures = isSelected
      ? [...selectedFeatures, featureId]
      : selectedFeatures?.filter(id => id !== featureId);
    
    setSelectedFeatures(updatedFeatures);
    updateFormData({ premiumFeatures: updatedFeatures });
  };

  const calculateTotal = () => {
    return selectedFeatures?.reduce((total, featureId) => {
      const feature = premiumFeatures?.find(f => f?.id === featureId);
      return total + (feature ? feature?.price : 0);
    }, 0);
  };

  const handlePaymentAndSubmit = async () => {
    setIsProcessingPayment(true);
    
    // Mock payment processing
    setTimeout(() => {
      setIsProcessingPayment(false);
      onSubmit();
    }, 3000);
  };

  const handleSkipAndSubmit = () => {
    updateFormData({ premiumFeatures: [] });
    onSubmit();
  };

  const totalAmount = calculateTotal();
  const hasSelectedFeatures = selectedFeatures?.length > 0;

  return (
    <div className="max-w-4xl mx-auto p-4 lg:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Premium Features
        </h3>
        <p className="text-muted-foreground">
          Boost your listing's visibility and performance with our premium features.
        </p>
      </div>
      <div className="space-y-6">
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {premiumFeatures?.map((feature) => {
            const isSelected = selectedFeatures?.includes(feature?.id);
            
            return (
              <div
                key={feature?.id}
                className={`relative p-6 rounded-lg border-2 transition-smooth cursor-pointer ${
                  isSelected
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleFeatureToggle(feature?.id, !isSelected)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${
                    isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon name={feature?.icon} size={24} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{feature?.name}</h4>
                      <Checkbox
                        checked={isSelected}
                        onChange={(e) => handleFeatureToggle(feature?.id, e?.target?.checked)}
                      />
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {feature?.description}
                    </p>
                    
                    <div className="mb-4">
                      <span className="text-lg font-bold text-foreground">
                        ${feature?.price}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">
                        {feature?.duration}
                      </span>
                    </div>
                    
                    <ul className="space-y-1">
                      {feature?.benefits?.map((benefit, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Icon name="Check" size={14} className="text-success" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        {hasSelectedFeatures && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h4 className="font-semibold text-foreground mb-4">Order Summary</h4>
            
            <div className="space-y-3">
              {selectedFeatures?.map((featureId) => {
                const feature = premiumFeatures?.find(f => f?.id === featureId);
                if (!feature) return null;
                
                return (
                  <div key={featureId} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon name={feature?.icon} size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">{feature?.name}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      ${feature?.price}
                    </span>
                  </div>
                );
              })}
              
              <div className="border-t border-border pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-lg font-bold text-foreground">
                    ${totalAmount?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Payment Information */}
        {hasSelectedFeatures && (
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Icon name="CreditCard" size={20} className="text-muted-foreground mt-0.5" />
              <div>
                <h4 className="font-medium text-foreground mb-1">Secure Payment</h4>
                <p className="text-sm text-muted-foreground">
                  Your payment is processed securely through Stripe. You can cancel premium features at any time from your dashboard.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onPrevious}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Contact Info
          </Button>
          
          <div className="flex items-center space-x-4">
            {hasSelectedFeatures ? (
              <>
                <Button
                  variant="ghost"
                  onClick={handleSkipAndSubmit}
                  disabled={isProcessingPayment}
                >
                  Skip Premium Features
                </Button>
                
                <Button
                  variant="default"
                  onClick={handlePaymentAndSubmit}
                  loading={isProcessingPayment}
                  iconName="CreditCard"
                  iconPosition="left"
                >
                  {isProcessingPayment ? 'Processing Payment...' : `Pay $${totalAmount?.toFixed(2)} & Submit`}
                </Button>
              </>
            ) : (
              <Button
                variant="default"
                onClick={handleSkipAndSubmit}
                iconName="Check"
                iconPosition="left"
              >
                Submit Listing
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumFeaturesStep;