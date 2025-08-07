import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const BasicInformationStep = ({ formData, updateFormData, onNext }) => {
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);

  const businessCategories = [
    { value: 'restaurant', label: 'Restaurant & Food' },
    { value: 'retail', label: 'Retail & Shopping' },
    { value: 'health', label: 'Health & Medical' },
    { value: 'beauty', label: 'Beauty & Wellness' },
    { value: 'automotive', label: 'Automotive' },
    { value: 'professional', label: 'Professional Services' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'fitness', label: 'Fitness & Sports' },
    { value: 'education', label: 'Education & Training' }
  ];

  const handleInputChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const generateAIContent = async () => {
    if (!formData?.businessName || !formData?.category) {
      return;
    }

    setIsGeneratingContent(true);
    
    // Mock AI content generation
    setTimeout(() => {
      const categoryLabel = businessCategories?.find(cat => cat?.value === formData?.category)?.label || formData?.category;
      const mockDescription = `Welcome to ${formData?.businessName}, your premier destination for ${categoryLabel?.toLowerCase()} services. We pride ourselves on delivering exceptional quality and outstanding customer service.\n\nOur experienced team is dedicated to meeting all your needs with professionalism and attention to detail. Whether you're looking for premium products or expert services, we're here to exceed your expectations.\n\nVisit us today and discover why customers choose ${formData?.businessName} for their ${categoryLabel?.toLowerCase()} needs.`;
      
      updateFormData({ description: mockDescription });
      setIsGeneratingContent(false);
    }, 2000);
  };

  const handleNext = () => {
    if (formData?.businessName && formData?.category && formData?.description) {
      onNext();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 lg:p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Basic Information
        </h3>
        <p className="text-muted-foreground">
          Let's start with the essential details about your business.
        </p>
      </div>
      <div className="space-y-6">
        <Input
          label="Business Name"
          type="text"
          placeholder="Enter your business name"
          value={formData?.businessName || ''}
          onChange={(e) => handleInputChange('businessName', e?.target?.value)}
          required
          description="This will be the main title of your listing"
        />

        <Select
          label="Business Category"
          placeholder="Select your business category"
          options={businessCategories}
          value={formData?.category || ''}
          onChange={(value) => handleInputChange('category', value)}
          required
          description="Choose the category that best describes your business"
          searchable
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">
              Business Description
            </label>
            <Button
              variant="outline"
              size="sm"
              onClick={generateAIContent}
              loading={isGeneratingContent}
              disabled={!formData?.businessName || !formData?.category}
              iconName="Sparkles"
              iconPosition="left"
            >
              {isGeneratingContent ? 'Generating...' : 'AI Generate'}
            </Button>
          </div>
          
          <textarea
            placeholder="Describe your business, services, and what makes you unique..."
            value={formData?.description || ''}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            rows={6}
            className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth resize-none"
            required
          />
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Minimum 50 characters recommended</span>
            <span>{(formData?.description || '')?.length}/500</span>
          </div>
        </div>

        <Input
          label="Website URL (Optional)"
          type="url"
          placeholder="https://www.yourbusiness.com"
          value={formData?.website || ''}
          onChange={(e) => handleInputChange('website', e?.target?.value)}
          description="Link to your business website"
        />

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <div className="text-sm text-muted-foreground">
            <Icon name="Save" size={16} className="inline mr-1" />
            Auto-saved 2 minutes ago
          </div>
          
          <Button
            variant="default"
            onClick={handleNext}
            disabled={!formData?.businessName || !formData?.category || !formData?.description}
            iconName="ArrowRight"
            iconPosition="right"
          >
            Continue to Location
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BasicInformationStep;