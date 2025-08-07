import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WelcomeOverlay = ({ onDismiss, onStartTour }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const tourSteps = [
    {
      title: "Welcome to NeoLocal",
      subtitle: "Experience Business Discovery Like Never Before",
      description: "Discover local businesses in an immersive 3D environment. Navigate through your neighborhood with cutting-edge visualization technology.",
      icon: "Globe",
      action: "Get Started",
      gradient: "from-primary to-secondary"
    },
    {
      title: "Interactive 3D Map",
      subtitle: "Intuitive Navigation & Control",
      description: "Use touch gestures or mouse controls to explore. Zoom, rotate, and pan through a beautiful 3D world to find businesses around you.",
      icon: "Navigation", 
      action: "Continue",
      gradient: "from-secondary to-accent"
    },
    {
      title: "Smart Filters",
      subtitle: "Personalized Business Discovery",
      description: "Filter by category, distance, ratings, and more. Use our intelligent control panel to customize your search experience perfectly.",
      icon: "Filter",
      action: "Continue", 
      gradient: "from-accent to-primary"
    },
    {
      title: "Business Details",
      subtitle: "Everything You Need to Know",
      description: "Click on any pin to see comprehensive business information, customer ratings, contact details, and get instant directions.",
      icon: "MapPin",
      action: "Start Exploring",
      gradient: "from-primary via-secondary to-accent"
    }
  ];

  const currentStepData = tourSteps?.[currentStep];
  const isLastStep = currentStep === tourSteps?.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      setIsVisible(false);
      setTimeout(() => {
        onDismiss();
        if (onStartTour) onStartTour();
      }, 300);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    setIsVisible(false);
    setTimeout(onDismiss, 300);
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ${
      isVisible 
        ? 'bg-black/70 backdrop-blur-lg' :'bg-black/0 backdrop-blur-none pointer-events-none'
    }`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
      </div>

      <div className={`relative bg-background/95 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden transition-all duration-500 ${
        isVisible 
          ? 'opacity-100 scale-100 translate-y-0' :'opacity-0 scale-95 translate-y-8'
      }`}>
        {/* Gradient border effect */}
        <div className={`absolute inset-0 bg-gradient-to-r ${currentStepData?.gradient} opacity-20 blur-xl -z-10`}></div>
        
        {/* Header with enhanced design */}
        <div className="relative p-8 text-center">
          {/* Floating icon with multiple layers */}
          <div className="relative flex items-center justify-center mx-auto mb-6">
            {/* Outer glow ring */}
            <div className={`absolute inset-0 w-24 h-24 bg-gradient-to-r ${currentStepData?.gradient} rounded-full blur-2xl opacity-40 animate-pulse`}></div>
            
            {/* Middle ring */}
            <div className={`absolute inset-0 w-20 h-20 bg-gradient-to-r ${currentStepData?.gradient} rounded-full opacity-20`}></div>
            
            {/* Icon container */}
            <div className={`relative flex items-center justify-center w-16 h-16 bg-gradient-to-r ${currentStepData?.gradient} rounded-2xl shadow-2xl transform hover:scale-110 transition-transform duration-300`}>
              <Icon name={currentStepData?.icon} size={32} className="text-white drop-shadow-lg" />
            </div>
            
            {/* Floating particles */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full animate-bounce"></div>
            <div className="absolute -bottom-1 -left-2 w-2 h-2 bg-gradient-to-r from-accent to-primary rounded-full animate-bounce animation-delay-500"></div>
          </div>
          
          <div className="space-y-3">
            <h2 className={`text-3xl font-bold bg-gradient-to-r ${currentStepData?.gradient} bg-clip-text text-transparent`}>
              {currentStepData?.title}
            </h2>
            
            <h3 className="text-lg font-semibold text-foreground/80">
              {currentStepData?.subtitle}
            </h3>
            
            <p className="text-muted-foreground leading-relaxed text-base max-w-md mx-auto">
              {currentStepData?.description}
            </p>
          </div>
        </div>

        {/* Enhanced progress indicators */}
        <div className="px-8 mb-8">
          <div className="flex justify-center space-x-3">
            {tourSteps?.map((_, index) => {
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;
              
              return (
                <div key={index} className="relative">
                  {/* Background track */}
                  <div className="w-12 h-2 bg-muted/30 rounded-full"></div>
                  
                  {/* Active/completed indicator */}
                  <div 
                    className={`absolute top-0 left-0 h-2 rounded-full transition-all duration-500 ${
                      isCompleted 
                        ? 'w-full bg-gradient-to-r from-primary to-secondary' 
                        : isActive 
                        ? 'w-8 bg-gradient-to-r from-primary to-secondary animate-pulse' :'w-0'
                    }`}
                  />
                  
                  {/* Step number */}
                  {isActive && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{index + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Enhanced action buttons */}
        <div className="p-8 pt-0">
          <div className="flex items-center justify-between">
            {/* Previous button */}
            <div className="flex">
              {currentStep > 0 && (
                <Button
                  variant="ghost"
                  onClick={handlePrevious}
                  className="group hover:bg-muted/50 transition-all duration-200"
                >
                  <Icon name="ChevronLeft" size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                  Back
                </Button>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                onClick={handleSkip}
                className="hover:bg-muted/50 transition-all duration-200"
              >
                Skip Tour
              </Button>
              
              <Button
                onClick={handleNext}
                className={`bg-gradient-to-r ${currentStepData?.gradient} hover:shadow-xl hover:scale-105 transition-all duration-300 text-white border-0 group relative overflow-hidden`}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                
                <span className="relative flex items-center">
                  {currentStepData?.action}
                  <Icon 
                    name={isLastStep ? "ArrowRight" : "ChevronRight"} 
                    size={16} 
                    className="ml-2 group-hover:translate-x-1 transition-transform" 
                  />
                </span>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className={`h-1 bg-gradient-to-r ${currentStepData?.gradient} opacity-50`}></div>
      </div>
    </div>
  );
};

export default WelcomeOverlay;