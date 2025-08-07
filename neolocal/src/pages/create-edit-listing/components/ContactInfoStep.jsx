import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ContactInfoStep = ({ formData, updateFormData, onNext, onPrevious }) => {
  const [selectedDays, setSelectedDays] = useState(formData?.businessHours || {});

  const daysOfWeek = [
    { key: 'monday', label: 'Monday' },
    { key: 'tuesday', label: 'Tuesday' },
    { key: 'wednesday', label: 'Wednesday' },
    { key: 'thursday', label: 'Thursday' },
    { key: 'friday', label: 'Friday' },
    { key: 'saturday', label: 'Saturday' },
    { key: 'sunday', label: 'Sunday' }
  ];

  const timeSlots = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour?.toString()?.padStart(2, '0')}:${minute?.toString()?.padStart(2, '0')}`;
      const displayTime = new Date(`2000-01-01T${time}`)?.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
      timeSlots?.push({ value: time, label: displayTime });
    }
  }

  const priceRanges = [
    { value: '$', label: '$ - Budget Friendly' },
    { value: '$$', label: '$$ - Moderate' },
    { value: '$$$', label: '$$$ - Expensive' },
    { value: '$$$$', label: '$$$$ - Very Expensive' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleHoursChange = (day, field, value) => {
    const updatedHours = {
      ...selectedDays,
      [day]: {
        ...selectedDays?.[day],
        [field]: value
      }
    };
    setSelectedDays(updatedHours);
    updateFormData({ businessHours: updatedHours });
  };

  const toggleDayOpen = (day, isOpen) => {
    const updatedHours = {
      ...selectedDays,
      [day]: isOpen ? {
        isOpen: true,
        openTime: '09:00',
        closeTime: '17:00'
      } : {
        isOpen: false,
        openTime: '',
        closeTime: ''
      }
    };
    setSelectedDays(updatedHours);
    updateFormData({ businessHours: updatedHours });
  };

  const copyHoursToAll = (sourceDay) => {
    const sourceHours = selectedDays?.[sourceDay];
    if (!sourceHours) return;

    const updatedHours = {};
    daysOfWeek?.forEach(day => {
      updatedHours[day.key] = { ...sourceHours };
    });
    setSelectedDays(updatedHours);
    updateFormData({ businessHours: updatedHours });
  };

  const handleNext = () => {
    if (formData?.phone && formData?.email) {
      onNext();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Contact Information & Hours
        </h3>
        <p className="text-muted-foreground">
          Help customers reach you and know when you're open.
        </p>
      </div>
      <div className="space-y-8">
        {/* Contact Information */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Contact Details</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              type="tel"
              placeholder="(555) 123-4567"
              value={formData?.phone || ''}
              onChange={(e) => handleInputChange('phone', e?.target?.value)}
              required
              description="Primary contact number"
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="contact@yourbusiness.com"
              value={formData?.email || ''}
              onChange={(e) => handleInputChange('email', e?.target?.value)}
              required
              description="Business email address"
            />
          </div>

          <Input
            label="Secondary Phone (Optional)"
            type="tel"
            placeholder="(555) 987-6543"
            value={formData?.secondaryPhone || ''}
            onChange={(e) => handleInputChange('secondaryPhone', e?.target?.value)}
            description="Additional contact number"
          />
        </div>

        {/* Business Hours */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground">Business Hours</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={() => copyHoursToAll('monday')}
              disabled={!selectedDays?.monday?.isOpen}
              iconName="Copy"
              iconPosition="left"
            >
              Copy Monday to All
            </Button>
          </div>

          <div className="space-y-3">
            {daysOfWeek?.map((day) => {
              const dayHours = selectedDays?.[day?.key] || { isOpen: false };
              
              return (
                <div key={day?.key} className="flex items-center space-x-4 p-3 bg-muted rounded-lg">
                  <div className="w-20">
                    <Checkbox
                      label={day?.label}
                      checked={dayHours?.isOpen || false}
                      onChange={(e) => toggleDayOpen(day?.key, e?.target?.checked)}
                    />
                  </div>
                  {dayHours?.isOpen ? (
                    <div className="flex items-center space-x-2 flex-1">
                      <Select
                        placeholder="Open"
                        options={timeSlots}
                        value={dayHours?.openTime || ''}
                        onChange={(value) => handleHoursChange(day?.key, 'openTime', value)}
                        className="flex-1"
                      />
                      <span className="text-muted-foreground">to</span>
                      <Select
                        placeholder="Close"
                        options={timeSlots}
                        value={dayHours?.closeTime || ''}
                        onChange={(value) => handleHoursChange(day?.key, 'closeTime', value)}
                        className="flex-1"
                      />
                    </div>
                  ) : (
                    <div className="flex-1 text-muted-foreground">
                      Closed
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pricing Information */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Pricing Information</h4>
          
          <Select
            label="Price Range"
            placeholder="Select your typical price range"
            options={priceRanges}
            value={formData?.priceRange || ''}
            onChange={(value) => handleInputChange('priceRange', value)}
            description="Help customers understand your pricing level"
          />

          <Input
            label="Special Offers (Optional)"
            type="text"
            placeholder="e.g., 10% off first visit, Free consultation"
            value={formData?.specialOffers || ''}
            onChange={(e) => handleInputChange('specialOffers', e?.target?.value)}
            description="Any current promotions or special deals"
          />
        </div>

        {/* Additional Services */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Services Offered</h4>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              'Delivery',
              'Pickup',
              'Online Ordering',
              'Appointments',
              'Walk-ins Welcome',
              'Parking Available',
              'Wheelchair Accessible',
              'Pet Friendly',
              'WiFi Available'
            ]?.map((service) => (
              <Checkbox
                key={service}
                label={service}
                checked={(formData?.services || [])?.includes(service)}
                onChange={(e) => {
                  const currentServices = formData?.services || [];
                  const updatedServices = e?.target?.checked
                    ? [...currentServices, service]
                    : currentServices?.filter(s => s !== service);
                  handleInputChange('services', updatedServices);
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onPrevious}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Back to Media
          </Button>
          
          <div className="flex items-center space-x-4">
            <div className="text-sm text-muted-foreground">
              <Icon name="Save" size={16} className="inline mr-1" />
              Auto-saved just now
            </div>
            
            <Button
              variant="default"
              onClick={handleNext}
              disabled={!formData?.phone || !formData?.email}
              iconName="ArrowRight"
              iconPosition="right"
            >
              Continue to Premium Features
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoStep;