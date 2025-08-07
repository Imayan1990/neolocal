import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const LoadingScreen = ({ progress = 0, message = "Loading 3D environment..." }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const loadingMessages = [
    "Initializing 3D engine...",
    "Loading business listings", 
    "Preparing interactive map...",
    "Optimizing visual effects...",
    "Ready to explore!"
  ];

  // Animate progress bar smoothly
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);
    return () => clearTimeout(timer);
  }, [progress]);

  // Cycle through loading messages
  useEffect(() => {
    if (progress < 100) {
      const messageTimer = setInterval(() => {
        setCurrentMessageIndex(prev => (prev + 1) % loadingMessages?.length);
      }, 2000);
      return () => clearInterval(messageTimer);
    }
  }, [progress, loadingMessages?.length]);

  return (
    <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/10 flex items-center justify-center z-50">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-3/4 w-24 h-24 bg-accent/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>
      <div className="text-center max-w-lg px-6 relative z-10">
        {/* Enhanced Logo with holographic effect */}
        <div className="flex items-center justify-center mb-12">
          <div className="relative">
            {/* Glowing background ring */}
            <div className="absolute inset-0 w-20 h-20 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur-md opacity-50 animate-pulse"></div>
            
            {/* Main logo container */}
            <div className="relative flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <svg
                viewBox="0 0 24 24"
                className="w-10 h-10 text-white drop-shadow-lg"
                fill="currentColor"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            
            {/* Floating particles around logo */}
            <div className="absolute top-0 left-0 w-2 h-2 bg-primary rounded-full animate-ping animation-delay-500"></div>
            <div className="absolute top-2 right-0 w-1 h-1 bg-secondary rounded-full animate-ping animation-delay-1000"></div>
            <div className="absolute bottom-0 left-2 w-1.5 h-1.5 bg-accent rounded-full animate-ping animation-delay-1500"></div>
          </div>
        </div>

        {/* Enhanced loading animation */}
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto mb-6">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 border-4 border-muted/30 rounded-full"></div>
            
            {/* Main progress ring */}
            <div 
              className="absolute inset-0 border-4 border-gradient-to-r from-primary via-secondary to-accent rounded-full border-t-transparent animate-spin transition-all duration-300"
              style={{ 
                animationDuration: '2s',
                transform: `rotate(${animatedProgress * 3.6}deg)`
              }}
            ></div>
            
            {/* Inner glowing ring */}
            <div className="absolute inset-3 border-2 border-primary/40 rounded-full animate-pulse"></div>
            
            {/* Center icon with floating effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <Icon name="Globe" size={40} className="text-primary animate-pulse drop-shadow-lg" />
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-md"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced progress bar */}
        <div className="mb-6">
          <div className="relative w-full bg-muted/50 rounded-full h-3 overflow-hidden backdrop-blur-sm border border-white/20">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 animate-pulse"></div>
            
            {/* Main progress bar */}
            <div 
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-500 ease-out relative overflow-hidden"
              style={{ width: `${animatedProgress}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-3">
            <p className="text-sm font-medium text-muted-foreground">
              {Math.round(animatedProgress)}% complete
            </p>
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-primary rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-secondary rounded-full animate-bounce animation-delay-200"></div>
              <div className="w-1 h-1 bg-accent rounded-full animate-bounce animation-delay-400"></div>
            </div>
          </div>
        </div>

        {/* Enhanced welcome message */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-3">
            Welcome to NeoLocal
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {loadingMessages?.[currentMessageIndex]}
          </p>
        </div>

        {/* Enhanced loading steps */}
        <div className="space-y-4">
          {[
            { threshold: 25, text: "Initializing 3D engine", icon: "Zap" },
            { threshold: 50, text: "Loading business listings", icon: "MapPin" },
            { threshold: 75, text: "Preparing interactive map", icon: "Map" },
            { threshold: 100, text: "Ready to explore", icon: "Rocket" }
          ]?.map((step, index) => {
            const isActive = animatedProgress >= step?.threshold;
            const isCompleted = animatedProgress > step?.threshold;
            
            return (
              <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 transition-all duration-300">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-gradient-to-r from-primary to-secondary shadow-lg' 
                    : isActive 
                    ? 'bg-primary/20 animate-pulse' :'bg-muted/20'
                }`}>
                  {isCompleted ? (
                    <Icon name="Check" size={16} className="text-white" />
                  ) : (
                    <Icon name={step?.icon} size={16} className={isActive ? 'text-primary' : 'text-muted-foreground'} />
                  )}
                </div>
                <span className={`text-sm font-medium transition-all duration-300 ${
                  isCompleted 
                    ? 'text-foreground' 
                    : isActive 
                    ? 'text-primary' :'text-muted-foreground'
                }`}>
                  {step?.text}
                </span>
                {isActive && !isCompleted && (
                  <div className="flex space-x-1 ml-auto">
                    <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 bg-primary rounded-full animate-pulse animation-delay-200"></div>
                    <div className="w-1 h-1 bg-primary rounded-full animate-pulse animation-delay-400"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;