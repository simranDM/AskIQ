import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QueryContext = ({ 
  originalQuery = "Show me the monthly revenue trends for Q3 2024 compared to Q3 2023",
  enhancedQuery = "Analyze monthly revenue trends for Q3 2024 (July-September) compared to Q3 2023, including percentage growth, seasonal patterns, and key performance indicators",
  onModifyQuery,
  onRerunQuery
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    "Add year-over-year comparison",
    "Include regional breakdown",
    "Show top performing products",
    "Add customer segment analysis"
  ];

  const handleSuggestionClick = (suggestion) => {
    if (onModifyQuery) {
      onModifyQuery(`${enhancedQuery} and ${suggestion?.toLowerCase()}`);
    }
    setShowSuggestions(false);
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6 shadow-elevation-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="MessageSquare" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text-primary">Query Analysis</h3>
            <p className="text-sm text-text-secondary">AI-enhanced natural language processing</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Lightbulb"
            iconPosition="left"
            onClick={() => setShowSuggestions(!showSuggestions)}
          >
            Suggestions
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Edit3"
            iconPosition="left"
            onClick={onModifyQuery}
          >
            Modify
          </Button>
        </div>
      </div>
      {/* Original Query */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="User" size={16} className="text-text-secondary" />
          <span className="text-sm font-medium text-text-secondary">Original Query</span>
        </div>
        <div className="bg-muted rounded-lg p-3">
          <p className="text-text-primary">{originalQuery}</p>
        </div>
      </div>
      {/* Enhanced Query */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">AI Enhanced Query</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-sm text-text-secondary hover:text-accent transition-colors duration-150"
          >
            {isExpanded ? 'Show Less' : 'Show More'}
          </button>
        </div>
        <div className="bg-accent/5 border border-accent/20 rounded-lg p-3">
          <p className={`text-text-primary ${!isExpanded ? 'line-clamp-2' : ''}`}>
            {enhancedQuery}
          </p>
        </div>
      </div>
      {/* AI Suggestions */}
      {showSuggestions && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="Sparkles" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Enhancement Suggestions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="text-left p-3 bg-muted hover:bg-accent/5 border border-border hover:border-accent/30 rounded-lg transition-all duration-150 group"
              >
                <div className="flex items-center space-x-2">
                  <Icon name="Plus" size={14} className="text-text-secondary group-hover:text-accent" />
                  <span className="text-sm text-text-primary group-hover:text-accent">
                    {suggestion}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Clock" size={14} />
          <span>Processed in 2.3 seconds</span>
          <div className="w-1 h-1 bg-text-secondary rounded-full"></div>
          <span>High confidence match</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={onRerunQuery}
          >
            Rerun Query
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Play"
            iconPosition="left"
            onClick={onRerunQuery}
          >
            Apply Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QueryContext;