import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LocationStep = ({ formData, updateFormData, onNext, onPrevious }) => {
  const [isValidatingAddress, setIsValidatingAddress] = useState(false);
  const [addressValidated, setAddressValidated] = useState(false);

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
    if (field === 'address' || field === 'city' || field === 'state' || field === 'zipCode') {
      setAddressValidated(false);
    }
  };

  const validateAddress = async () => {
    if (!formData?.address || !formData?.city || !formData?.state || !formData?.zipCode) {
      return;
    }

    setIsValidatingAddress(true);
    
    // Mock address validation
    setTimeout(() => {
      setAddressValidated(true);
      setIsValidatingAddress(false);
      // Mock coordinates
      updateFormData({
        latitude: 40.7128 + (Math.random() - 0.5) * 0.1,
        longitude: -74.0060 + (Math.random() - 0.5) * 0.1
      });
    }, 1500);
  };

  const handleNext = () => {
    if (formData?.address && formData?.city && formData?.state && formData?.zipCode) {
      onNext();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Location Details
        </h3>
        <p className="text-muted-foreground">
          Help customers find your business with accurate location information.
        </p>
      </div>
      <div className="space-y-6">
        <Input
          label="Street Address"
          type="text"
          placeholder="123 Main Street"
          value={formData?.address || ''}
          onChange={(e) => handleInputChange('address', e?.target?.value)}
          required
          description="Enter your complete street address"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="City"
            type="text"
            placeholder="New York"
            value={formData?.city || ''}
            onChange={(e) => handleInputChange('city', e?.target?.value)}
            required
          />

          <Input
            label="State/Province"
            type="text"
            placeholder="NY"
            value={formData?.state || ''}
            onChange={(e) => handleInputChange('state', e?.target?.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="ZIP/Postal Code"
            type="text"
            placeholder="10001"
            value={formData?.zipCode || ''}
            onChange={(e) => handleInputChange('zipCode', e?.target?.value)}
            required
          />

          <Input
            label="Country"
            type="text"
            placeholder="United States"
            value={formData?.country || 'United States'}
            onChange={(e) => handleInputChange('country', e?.target?.value)}
            required
          />
        </div>

        <div className="bg-muted rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-foreground">Address Validation</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={validateAddress}
              loading={isValidatingAddress}
              disabled={!formData?.address || !formData?.city || !formData?.state || !formData?.zipCode}
              iconName="MapPin"
              iconPosition="left"
            >
              {isValidatingAddress ? 'Validating...' : 'Validate Address'}
            </Button>
          </div>
          
          {addressValidated && (
            <div className="flex items-center space-x-2 text-success">
              <Icon name="CheckCircle" size={16} />
              <span className="text-sm">Address validated successfully</span>
            </div>
          )}
        </div>

        {/* Map Preview */}
        <div className="bg-muted rounded-lg overflow-hidden" style={{ height: '300px' }}>
          <div className="w-full h-full flex items-center justify-center">
            {formData?.latitude && formData?.longitude ? (
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Business Location"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${formData?.latitude},${formData?.longitude}&z=15&output=embed`}
                className="border-0"
              />
            ) : (
              <div className="text-center text-muted-foreground">
                <Icon name="Map" size={48} className="mx-auto mb-2 opacity-50" />
                <p>Map preview will appear after address validation</p>
              </div>
            )}
          </div>
        </div>

        <Input
          label="Additional Location Notes (Optional)"
          type="text"
          placeholder="e.g., Second floor, Suite 200, Near the mall entrance"
          value={formData?.locationNotes || ''}
          onChange={(e) => handleInputChange('locationNotes', e?.target?.value)}
          description="Help customers find you with specific directions"
        />

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onPrevious}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Basic Info
          </Button>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-muted-foreground">
              <Icon name="Save" size={16} className="inline mr-1" />
              Auto-saved just now
            </div>
            
            <Button
              variant="default"
              onClick={handleNext}
              disabled={!formData?.address || !formData?.city || !formData?.state || !formData?.zipCode}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Continue to Media
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationStep;