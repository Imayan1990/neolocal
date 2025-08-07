import React from 'react';
import Icon from '../../../components/AppIcon';

const FormStepIndicator = ({ currentStep, totalSteps, steps, onStepClick }) => {
  return (
    <div className="w-full bg-card border-b border-border p-4 lg:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            Step {currentStep} of {totalSteps}
          </h2>
          <span className="text-sm text-muted-foreground">
            {Math.round((currentStep / totalSteps) * 100)}% Complete
          </span>
        </div>
        
        <div className="flex items-center space-x-2 lg:space-x-4 overflow-x-auto pb-2">
          {steps?.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;
            const isClickable = stepNumber <= currentStep;
            
            return (
              <React.Fragment key={step?.id}>
                <button
                  onClick={() => isClickable && onStepClick(stepNumber)}
                  disabled={!isClickable}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-smooth min-w-max ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : isCompleted
                      ? 'bg-success text-success-foreground hover:bg-success/90'
                      : 'bg-muted text-muted-foreground'
                  } ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  <div className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                    isActive || isCompleted ? 'bg-white/20' : 'bg-white/10'
                  }`}>
                    {isCompleted ? (
                      <Icon name="Check" size={14} />
                    ) : (
                      stepNumber
                    )}
                  </div>
                  <span className="text-sm font-medium hidden sm:block">
                    {step?.title}
                  </span>
                </button>
                {index < steps?.length - 1 && (
                  <div className={`hidden lg:block w-8 h-0.5 ${
                    stepNumber < currentStep ? 'bg-success' : 'bg-border'
                  }`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FormStepIndicator;