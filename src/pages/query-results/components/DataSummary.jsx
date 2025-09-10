import React from 'react';
import Icon from '../../../components/AppIcon';

const DataSummary = ({ 
  metrics = [],
  onMetricClick
}) => {
  const defaultMetrics = [
    {
      id: 'total_revenue',
      label: 'Total Revenue (Q3 2024)',
      value: '$9.2M',
      change: '+17.9%',
      changeType: 'positive',
      icon: 'DollarSign',
      description: 'Compared to Q3 2023'
    },
    {
      id: 'avg_monthly',
      label: 'Average Monthly Revenue',
      value: '$3.07M',
      change: '+$450K',
      changeType: 'positive',
      icon: 'TrendingUp',
      description: 'Monthly average increase'
    },
    {
      id: 'growth_rate',
      label: 'Growth Rate',
      value: '17.9%',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'BarChart3',
      description: 'Year-over-year improvement'
    },
    {
      id: 'peak_month',
      label: 'Peak Performance',
      value: 'August',
      change: '$3.1M',
      changeType: 'neutral',
      icon: 'Award',
      description: 'Highest revenue month'
    }
  ];

  const displayMetrics = metrics?.length > 0 ? metrics : defaultMetrics;

  const getChangeColor = (changeType) => {
    switch (changeType) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-error';
      default:
        return 'text-text-secondary';
    }
  };

  const getChangeIcon = (changeType) => {
    switch (changeType) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      default:
        return 'Minus';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6 shadow-elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            Data Summary
          </h3>
          <p className="text-sm text-text-secondary">
            Key performance indicators and statistical insights
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-xs text-text-secondary">
            <Icon name="Clock" size={12} />
            <span>Updated 2 min ago</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {displayMetrics?.map((metric) => (
          <div
            key={metric?.id}
            onClick={() => onMetricClick && onMetricClick(metric)}
            className={`bg-muted rounded-lg p-4 transition-all duration-150 ${
              onMetricClick ? 'cursor-pointer hover:bg-accent/5 hover:border-accent/30 border border-transparent' : ''
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name={metric?.icon} size={20} className="text-primary" />
              </div>
              <div className={`flex items-center space-x-1 ${getChangeColor(metric?.changeType)}`}>
                <Icon name={getChangeIcon(metric?.changeType)} size={14} />
                <span className="text-sm font-medium">{metric?.change}</span>
              </div>
            </div>

            <div className="mb-2">
              <div className="text-2xl font-bold text-text-primary mb-1">
                {metric?.value}
              </div>
              <div className="text-sm font-medium text-text-primary">
                {metric?.label}
              </div>
            </div>

            <div className="text-xs text-text-secondary">
              {metric?.description}
            </div>
          </div>
        ))}
      </div>
      {/* Additional Insights */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-success/5 border border-success/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-success">Positive Trend</span>
            </div>
            <p className="text-sm text-text-primary">
              Revenue shows consistent upward trajectory with strong month-over-month growth across all quarters.
            </p>
          </div>

          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="AlertCircle" size={16} className="text-accent" />
              <span className="text-sm font-medium text-accent">Recommendation</span>
            </div>
            <p className="text-sm text-text-primary">
              Consider analyzing seasonal patterns and customer segments to optimize Q4 performance strategies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataSummary;