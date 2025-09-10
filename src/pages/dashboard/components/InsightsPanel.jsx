import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const InsightsPanel = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const capabilityTags = [
    {
      id: 'realtime',
      label: 'Real-time Processing',
      icon: 'Zap',
      color: 'text-accent bg-accent/10'
    },
    {
      id: 'ai',
      label: 'AI-Powered',
      icon: 'Brain',
      color: 'text-success bg-success/10'
    },
    {
      id: 'interactive',
      label: 'Interactive Charts',
      icon: 'BarChart3',
      color: 'text-primary bg-primary/10'
    }
  ];

  const insights = [
    {
      id: 1,
      title: 'Revenue Growth',
      value: '+12.5%',
      trend: 'up',
      description: 'Compared to last quarter',
      icon: 'TrendingUp'
    },
    {
      id: 2,
      title: 'Active Customers',
      value: '24,891',
      trend: 'up',
      description: '+3.2% from last month',
      icon: 'Users'
    },
    {
      id: 3,
      title: 'Risk Score',
      value: '2.1',
      trend: 'down',
      description: 'Lower is better',
      icon: 'Shield'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Query executed',
      description: 'Monthly revenue analysis completed',
      timestamp: '2 minutes ago',
      status: 'success'
    },
    {
      id: 2,
      action: 'Report generated',
      description: 'Customer segmentation report ready',
      timestamp: '15 minutes ago',
      status: 'success'
    },
    {
      id: 3,
      action: 'Data refresh',
      description: 'Production database sync completed',
      timestamp: '1 hour ago',
      status: 'info'
    }
  ];

  useEffect(() => {
    // Simulate processing animation
    const interval = setInterval(() => {
      setIsProcessing(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border border-border rounded-lg shadow-elevation-2 h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-text-primary mb-4">Insights Panel</h2>
        
        {/* Capability Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {capabilityTags?.map((tag) => (
            <div
              key={tag?.id}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium ${tag?.color}`}
            >
              <Icon name={tag?.icon} size={12} />
              <span>{tag?.label}</span>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'overview' ?'bg-surface text-text-primary shadow-sm' :'text-muted-foreground hover:text-text-primary'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'activity' ?'bg-surface text-text-primary shadow-sm' :'text-muted-foreground hover:text-text-primary'
            }`}
          >
            Activity
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'overview' ? (
          <div className="space-y-6">
            {/* Key Insights */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Key Insights</h3>
              <div className="space-y-3">
                {insights?.map((insight) => (
                  <div key={insight?.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="p-1.5 bg-muted rounded-lg">
                          <Icon name={insight?.icon} size={14} className="text-muted-foreground" />
                        </div>
                        <span className="text-sm font-medium text-text-primary">
                          {insight?.title}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-lg font-semibold text-text-primary">
                          {insight?.value}
                        </span>
                        <Icon 
                          name={insight?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                          size={14} 
                          className={insight?.trend === 'up' ? 'text-success' : 'text-error'} 
                        />
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{insight?.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Processing Status */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Processing Status</h3>
              <div className="p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${isProcessing ? 'bg-accent/10' : 'bg-success/10'}`}>
                    {isProcessing ? (
                      <div className="animate-spin">
                        <Icon name="Loader2" size={16} className="text-accent" />
                      </div>
                    ) : (
                      <Icon name="CheckCircle" size={16} className="text-success" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {isProcessing ? 'Processing Data...' : 'Ready for Analysis'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {isProcessing ? 'Analyzing patterns and trends' : 'All systems operational'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground">Queries Today</div>
                  <div className="text-lg font-semibold text-text-primary">47</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground">Reports Generated</div>
                  <div className="text-lg font-semibold text-text-primary">12</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground">Data Points</div>
                  <div className="text-lg font-semibold text-text-primary">2.4M</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground">Avg Response</div>
                  <div className="text-lg font-semibold text-text-primary">1.2s</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-text-primary">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity?.map((activity) => (
                <div key={activity?.id} className="flex items-start space-x-3 p-3 border border-border rounded-lg">
                  <div className={`p-1.5 rounded-full mt-0.5 ${
                    activity?.status === 'success' ? 'bg-success/10' :
                    activity?.status === 'info' ? 'bg-primary/10' : 'bg-warning/10'
                  }`}>
                    <Icon 
                      name={
                        activity?.status === 'success' ? 'CheckCircle' :
                        activity?.status === 'info' ? 'Info' : 'AlertCircle'
                      } 
                      size={12} 
                      className={
                        activity?.status === 'success' ? 'text-success' :
                        activity?.status === 'info' ? 'text-primary' : 'text-warning'
                      } 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-text-primary">
                      {activity?.action}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {activity?.description}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {activity?.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/50">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last updated: Just now</span>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} className="text-success" />
            <span>Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;