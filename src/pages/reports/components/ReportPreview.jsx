import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReportPreview = ({ selectedReport, onClose }) => {
  if (!selectedReport) {
    return (
      <div className="bg-surface border border-border rounded-lg p-8 text-center">
        <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
        <h3 className="text-lg font-medium text-text-primary mb-2">Select a Report</h3>
        <p className="text-text-secondary">
          Choose a report from the table to view its preview and details.
        </p>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getChartTypeIcon = (chartType) => {
    const iconMap = {
      'bar': 'BarChart3',
      'line': 'TrendingUp',
      'pie': 'PieChart',
      'table': 'Table',
      'scatter': 'Scatter',
      'area': 'AreaChart'
    };
    return iconMap?.[chartType] || 'BarChart3';
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'private': 'text-gray-600',
      'shared': 'text-blue-600',
      'public': 'text-green-600',
      'expired': 'text-red-600'
    };
    return colorMap?.[status] || 'text-gray-600';
  };

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-text-primary">Report Preview</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          iconName="X"
          className="h-8 w-8 p-0"
        />
      </div>
      {/* Content */}
      <div className="p-6">
        {/* Report Title and Description */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            {selectedReport?.name}
          </h2>
          <p className="text-text-secondary leading-relaxed">
            {selectedReport?.description}
          </p>
        </div>

        {/* Chart Preview Thumbnail */}
        <div className="mb-6">
          <div className="aspect-video bg-muted rounded-lg border border-border flex items-center justify-center">
            <div className="text-center">
              <Icon 
                name={getChartTypeIcon(selectedReport?.chartType)} 
                size={64} 
                className="text-text-secondary mx-auto mb-3" 
              />
              <p className="text-sm text-text-secondary">
                {selectedReport?.chartType?.charAt(0)?.toUpperCase() + selectedReport?.chartType?.slice(1)} Chart Preview
              </p>
              <p className="text-xs text-text-secondary mt-1">
                Click "View Report" to see full visualization
              </p>
            </div>
          </div>
        </div>

        {/* Report Details */}
        <div className="space-y-4 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-secondary">Created Date</label>
              <p className="text-sm text-text-primary mt-1">
                {formatDate(selectedReport?.createdAt)}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Created By</label>
              <p className="text-sm text-text-primary mt-1">{selectedReport?.createdBy}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Data Source</label>
              <div className="flex items-center gap-2 mt-1">
                <Icon name="Database" size={14} className="text-text-secondary" />
                <span className="text-sm text-text-primary">{selectedReport?.dataSource}</span>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-text-secondary">Sharing Status</label>
              <p className={`text-sm mt-1 font-medium ${getStatusColor(selectedReport?.status)}`}>
                {selectedReport?.status?.charAt(0)?.toUpperCase() + selectedReport?.status?.slice(1)}
              </p>
            </div>
          </div>

          {selectedReport?.lastModified && (
            <div>
              <label className="text-sm font-medium text-text-secondary">Last Modified</label>
              <p className="text-sm text-text-primary mt-1">
                {formatDate(selectedReport?.lastModified)}
              </p>
            </div>
          )}

          {selectedReport?.query && (
            <div>
              <label className="text-sm font-medium text-text-secondary">Original Query</label>
              <div className="mt-1 p-3 bg-muted rounded-md border border-border">
                <p className="text-sm text-text-primary font-mono">
                  {selectedReport?.query}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Summary Statistics */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-text-secondary mb-3">Summary Statistics</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-lg font-semibold text-text-primary">
                {selectedReport?.stats?.recordCount?.toLocaleString() || '0'}
              </div>
              <div className="text-xs text-text-secondary">Records</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-lg font-semibold text-text-primary">
                {selectedReport?.stats?.executionTime || '0.5s'}
              </div>
              <div className="text-xs text-text-secondary">Execution Time</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button 
            variant="default" 
            iconName="Eye" 
            iconPosition="left"
            className="flex-1"
          >
            View Full Report
          </Button>
          <Button 
            variant="outline" 
            iconName="Edit" 
            iconPosition="left"
            className="flex-1"
          >
            Edit Report
          </Button>
          <Button 
            variant="outline" 
            iconName="Share" 
            iconPosition="left"
            className="flex-1"
          >
            Share Report
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReportPreview;