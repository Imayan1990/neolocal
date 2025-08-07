import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import FormStepIndicator from './components/FormStepIndicator';
import BasicInformationStep from './components/BasicInformationStep';
import LocationStep from './components/LocationStep';
import MediaUploadStep from './components/MediaUploadStep';
import ContactInfoStep from './components/ContactInfoStep';
import PremiumFeaturesStep from './components/PremiumFeaturesStep';
import ListingPreview from './components/ListingPreview';

const CreateEditListing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [lastSaved, setLastSaved] = useState(new Date());

  // Mock current user
  const currentUser = {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    role: "business_owner"
  };

  const [formData, setFormData] = useState({
    businessName: '',
    category: '',
    description: '',
    website: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    locationNotes: '',
    latitude: null,
    longitude: null,
    images: [],
    phone: '',
    email: '',
    secondaryPhone: '',
    businessHours: {},
    priceRange: '',
    specialOffers: '',
    services: [],
    premiumFeatures: []
  });

  const steps = [
    { id: 1, title: 'Basic Info', component: BasicInformationStep },
    { id: 2, title: 'Location', component: LocationStep },
    { id: 3, title: 'Media', component: MediaUploadStep },
    { id: 4, title: 'Contact', component: ContactInfoStep },
    { id: 5, title: 'Premium', component: PremiumFeaturesStep }
  ];

  // Auto-save functionality
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      // Mock auto-save
      setLastSaved(new Date());
    }, 30000); // Auto-save every 30 seconds

    return () => clearInterval(autoSaveInterval);
  }, [formData]);

  // Load draft data on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('listing-draft');
    if (savedDraft) {
      try {
        const draftData = JSON.parse(savedDraft);
        setFormData(draftData);
      } catch (error) {
        console.error('Error loading draft:', error);
      }
    }
  }, []);

  // Save draft to localStorage
  useEffect(() => {
    localStorage.setItem('listing-draft', JSON.stringify(formData));
  }, [formData]);

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleStepClick = (stepNumber) => {
    if (stepNumber <= currentStep) {
      setCurrentStep(stepNumber);
    }
  };

  const handleNext = () => {
    if (currentStep < steps?.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      // Mock submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Clear draft
      localStorage.removeItem('listing-draft');
      
      // Navigate to dashboard with success message
      navigate('/user-dashboard', { 
        state: { 
          message: 'Your listing has been submitted successfully and is pending approval.',
          type: 'success'
        }
      });
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
    }
  };

  const handleExit = () => {
    setShowExitModal(true);
  };

  const confirmExit = () => {
    navigate('/user-dashboard');
  };

  const cancelExit = () => {
    setShowExitModal(false);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const CurrentStepComponent = steps?.[currentStep - 1]?.component;

  const customBreadcrumbs = [
    { label: 'Dashboard', path: '/user-dashboard' },
    { label: 'Create Listing', path: '/create-edit-listing', isLast: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onNavigate={handleNavigation} />
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <BreadcrumbNavigation customBreadcrumbs={customBreadcrumbs} />
              <h1 className="text-2xl font-bold text-foreground mt-2">
                Create New Listing
              </h1>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPreview(true)}
                iconName="Eye"
                iconPosition="left"
              >
                Preview
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleExit}
                iconName="X"
                iconPosition="left"
              >
                Exit
              </Button>
            </div>
          </div>
        </div>
      </div>
      <FormStepIndicator
        currentStep={currentStep}
        totalSteps={steps?.length}
        steps={steps}
        onStepClick={handleStepClick}
      />
      <main className="flex-1 py-8">
        <CurrentStepComponent
          formData={formData}
          updateFormData={updateFormData}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onSubmit={handleSubmit}
        />
      </main>
      {/* Preview Modal */}
      <ListingPreview
        formData={formData}
        isVisible={showPreview}
        onClose={() => setShowPreview(false)}
      />
      {/* Exit Confirmation Modal */}
      {showExitModal && (
        <div className="fixed inset-0 bg-black/50 z-200 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg shadow-prominent max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Exit Without Saving?</h3>
                <p className="text-sm text-muted-foreground">
                  Your progress will be saved as a draft
                </p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6">
              You can continue editing this listing later from your dashboard.
            </p>
            
            <div className="flex items-center justify-end space-x-3">
              <Button variant="outline" onClick={cancelExit}>
                Continue Editing
              </Button>
              <Button variant="default" onClick={confirmExit}>
                Save & Exit
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black/50 z-200 flex items-center justify-center">
          <div className="bg-background rounded-lg shadow-prominent p-8 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Upload" size={24} className="text-primary animate-pulse" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Submitting Your Listing</h3>
            <p className="text-muted-foreground">
              Please wait while we process your submission...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateEditListing;