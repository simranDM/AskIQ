import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const QueryInterface = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedChartType, setSelectedChartType] = useState('auto');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isDashboardMode, setIsDashboardMode] = useState(false);

  const chartTypes = [
    { value: 'auto', label: 'Auto-Select (Recommended)' },
    { value: 'bar', label: 'Bar Chart' },
    { value: 'line', label: 'Line Chart' },
    { value: 'pie', label: 'Pie Chart' },
    { value: 'scatter', label: 'Scatter Plot' },
    { value: 'table', label: 'Data Table' }
  ];

  const queryTemplates = [
    {
      id: 1,
      title: 'Monthly Revenue Analysis',
      query: 'Show me the monthly revenue trends for the last 12 months',
      category: 'Revenue'
    },
    {
      id: 2,
      title: 'Customer Segmentation',
      query: 'Analyze customer segments by transaction volume and frequency',
      category: 'Customers'
    },
    {
      id: 3,
      title: 'Risk Assessment',
      query: 'Display high-risk transactions above $10,000 in the last 30 days',
      category: 'Risk'
    },
    {
      id: 4,
      title: 'Product Performance',
      query: 'Compare performance of different financial products this quarter',
      category: 'Products'
    }
  ];

  const recentQueries = [
    {
      id: 1,
      query: 'Show loan default rates by region',
      timestamp: '2 hours ago',
      chartType: 'bar'
    },
    {
      id: 2,
      query: 'Customer acquisition trends this year',
      timestamp: '1 day ago',
      chartType: 'line'
    },
    {
      id: 3,
      query: 'Top 10 profitable branches',
      timestamp: '2 days ago',
      chartType: 'table'
    }
  ];

  const aiSuggestions = [
    'Add time period filter',
    'Include regional breakdown',
    'Compare with previous year',
    'Add risk categories'
  ];

  const handleQueryChange = (e) => {
    const value = e?.target?.value;
    setQuery(value);
    setShowSuggestions(value?.length > 10);
  };

  const handleAnalyze = async () => {
    if (!query?.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false);
      // Navigate to query results with query parameter
      navigate(`/query-results?query=${encodeURIComponent(query)}&chartType=${selectedChartType}`);
    }, 3000);
  };

  const handleTemplateSelect = (template) => {
    setQuery(template?.query);
    setShowSuggestions(false);
    // Auto-execute template queries for better UX
    setTimeout(() => {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        navigate(`/query-results?query=${encodeURIComponent(template?.query)}&chartType=auto`);
      }, 2000);
    }, 500);
  };

  const handleRecentQuerySelect = (recentQuery) => {
    setQuery(recentQuery?.query);
    setSelectedChartType(recentQuery?.chartType);
    // Auto-navigate to results for recent queries
    setTimeout(() => {
      navigate(`/query-results?query=${encodeURIComponent(recentQuery?.query)}&chartType=${recentQuery?.chartType}`);
    }, 500);
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-elevation-2 h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Natural Language Query</h2>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Dashboard Mode</span>
            <button
              onClick={() => setIsDashboardMode(!isDashboardMode)}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                isDashboardMode ? 'bg-accent' : 'bg-muted'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                  isDashboardMode ? 'translate-x-5' : 'translate-x-1'
                }`}
              />
            </button>
            {isDashboardMode && (
              <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full font-medium">
                PRO
              </span>
            )}
          </div>
        </div>

        {/* Query Input */}
        <div className="relative">
          <div className="relative">
            <textarea
              value={query}
              onChange={handleQueryChange}
              placeholder="Ask anything about your data... e.g., 'Show me the top 10 customers by transaction volume this month'"
              className="w-full h-24 p-4 pr-12 border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent text-sm"
            />
            <div className="absolute top-3 right-3">
              <Icon name="Sparkles" size={16} className="text-accent" />
            </div>
          </div>

          {/* AI Suggestions */}
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-elevation-3 z-10">
              <div className="p-3 border-b border-border">
                <div className="flex items-center space-x-2">
                  <Icon name="Lightbulb" size={14} className="text-accent" />
                  <span className="text-sm font-medium text-text-primary">AI Enhancement Suggestions</span>
                </div>
              </div>
              <div className="p-2">
                {aiSuggestions?.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => setQuery(prev => `${prev} ${suggestion}`)}
                    className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:text-text-primary hover:bg-accent/5 rounded-md transition-colors"
                  >
                    + {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chart Type Selection */}
        <div className="mt-4">
          <Select
            label="Preferred Chart Type"
            options={chartTypes}
            value={selectedChartType}
            onChange={setSelectedChartType}
          />
        </div>

        {/* Action Button */}
        <div className="mt-6">
          <Button
            onClick={handleAnalyze}
            loading={isAnalyzing}
            iconName="Zap"
            iconPosition="left"
            fullWidth
            disabled={!query?.trim()}
          >
            {isAnalyzing ? 'Analyzing Data...' : 'Quick Analyze & Generate Insights'}
          </Button>
        </div>
      </div>
      {/* Query Templates & Recent Queries */}
      <div className="flex-1 overflow-y-auto">
        {/* Query Templates */}
        <div className="p-6 border-b border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Query Templates</h3>
          <div className="grid grid-cols-1 gap-2">
            {queryTemplates?.map((template) => (
              <button
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className="text-left p-3 border border-border rounded-lg hover:border-accent/50 hover:bg-accent/5 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-text-primary">{template?.title}</div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {template?.query}
                    </div>
                  </div>
                  <div className="ml-3">
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                      {template?.category}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Queries */}
        <div className="p-6">
          <h3 className="text-sm font-medium text-text-primary mb-3">Recent Queries</h3>
          <div className="space-y-2">
            {recentQueries?.map((recentQuery) => (
              <button
                key={recentQuery?.id}
                onClick={() => handleRecentQuerySelect(recentQuery)}
                className="w-full text-left p-3 border border-border rounded-lg hover:border-accent/50 hover:bg-accent/5 transition-all duration-200"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-muted rounded-lg">
                    <Icon 
                      name={recentQuery?.chartType === 'bar' ? 'BarChart3' : 
                            recentQuery?.chartType === 'line' ? 'TrendingUp' : 'Table'} 
                      size={14} 
                      className="text-muted-foreground" 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-text-primary line-clamp-1">
                      {recentQuery?.query}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {recentQuery?.timestamp}
                    </div>
                  </div>
                  <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QueryInterface;