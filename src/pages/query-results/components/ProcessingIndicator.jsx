import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingIndicator = ({ 
  isProcessing = false,
  progress = 0,
  stage = 'analyzing',
  onCancel
}) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  const stages = [
    { 
      key: 'parsing', 
      label: 'Parsing Query', 
      icon: 'FileSearch',
      description: 'Understanding natural language input'
    },
    { 
      key: 'analyzing', 
      label: 'Analyzing Data', 
      icon: 'Database',
      description: 'Processing database connections'
    },
    { 
      key: 'generating', 
      label: 'Generating Insights', 
      icon: 'Zap',
      description: 'Creating visualizations and reports'
    },
    { 
      key: 'finalizing', 
      label: 'Finalizing Results', 
      icon: 'CheckCircle',
      description: 'Preparing final output'
    }
  ];

  useEffect(() => {
    if (isProcessing) {
      const interval = setInterval(() => {
        setAnimatedProgress(prev => {
          const target = progress;
          const diff = target - prev;
          return prev + (diff * 0.1);
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isProcessing, progress]);

  useEffect(() => {
    const stageIndex = Math.floor((animatedProgress / 100) * stages?.length);
    setCurrentStage(Math.min(stageIndex, stages?.length - 1));
  }, [animatedProgress, stages?.length]);

  if (!isProcessing) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-surface border border-border rounded-lg shadow-elevation-modal p-8 max-w-md w-full mx-4">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="animate-spin">
              <Icon name="Loader2" size={32} className="text-accent" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Processing Your Query
          </h3>
          <p className="text-sm text-text-secondary">
            Please wait while we analyze your data and generate insights
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text-primary">
              {Math.round(animatedProgress)}% Complete
            </span>
            <span className="text-xs text-text-secondary">
              {stages?.[currentStage]?.label}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
        </div>

        {/* Current Stage */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 p-4 bg-accent/5 border border-accent/20 rounded-lg">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name={stages?.[currentStage]?.icon} size={20} className="text-accent" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-text-primary">
                {stages?.[currentStage]?.label}
              </div>
              <div className="text-xs text-text-secondary">
                {stages?.[currentStage]?.description}
              </div>
            </div>
          </div>
        </div>

        {/* Stage Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            {stages?.map((stage, index) => (
              <div key={stage?.key} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 transition-all duration-300 ${
                  index <= currentStage 
                    ? 'bg-accent text-white' :'bg-muted text-text-secondary'
                }`}>
                  {index < currentStage ? (
                    <Icon name="Check" size={16} />
                  ) : index === currentStage ? (
                    <div className="animate-pulse">
                      <Icon name={stage?.icon} size={16} />
                    </div>
                  ) : (
                    <Icon name={stage?.icon} size={16} />
                  )}
                </div>
                <span className={`text-xs text-center transition-colors duration-300 ${
                  index <= currentStage ? 'text-accent' : 'text-text-secondary'
                }`}>
                  {stage?.label?.split(' ')?.[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Processing Details */}
        <div className="bg-muted rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Info" size={14} className="text-text-secondary" />
            <span className="text-xs font-medium text-text-secondary">Processing Details</span>
          </div>
          <div className="space-y-1 text-xs text-text-secondary">
            <div className="flex justify-between">
              <span>Records analyzed:</span>
              <span className="font-medium">1,247,892</span>
            </div>
            <div className="flex justify-between">
              <span>Processing time:</span>
              <span className="font-medium">~2.3 seconds</span>
            </div>
            <div className="flex justify-between">
              <span>Data sources:</span>
              <span className="font-medium">3 databases</span>
            </div>
          </div>
        </div>

        {/* Cancel Button */}
        {onCancel && (
          <div className="text-center">
            <button
              onClick={onCancel}
              className="text-sm text-text-secondary hover:text-error transition-colors duration-150"
            >
              Cancel Processing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcessingIndicator;