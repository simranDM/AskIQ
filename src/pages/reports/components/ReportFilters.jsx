import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ReportFilters = ({ onFiltersChange, onClearFilters }) => {
  const [filters, setFilters] = useState({
    searchTerm: '',
    dateRange: 'all',
    reportType: 'all',
    dataSource: 'all'
  });

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const reportTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'financial', label: 'Financial Analysis' },
    { value: 'risk', label: 'Risk Assessment' },
    { value: 'compliance', label: 'Compliance Report' },
    { value: 'performance', label: 'Performance Metrics' },
    { value: 'custom', label: 'Custom Query' }
  ];

  const dataSourceOptions = [
    { value: 'all', label: 'All Sources' },
    { value: 'production', label: 'Production DB' },
    { value: 'analytics', label: 'Analytics DB' },
    { value: 'warehouse', label: 'Data Warehouse' },
    { value: 'external', label: 'External APIs' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      searchTerm: '',
      dateRange: 'all',
      reportType: 'all',
      dataSource: 'all'
    };
    setFilters(clearedFilters);
    onClearFilters();
  };

  const hasActiveFilters = filters?.searchTerm || 
    filters?.dateRange !== 'all' || 
    filters?.reportType !== 'all' || 
    filters?.dataSource !== 'all';

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-end gap-4">
        {/* Search Input */}
        <div className="flex-1 lg:max-w-sm">
          <Input
            type="search"
            placeholder="Search reports by name or description..."
            value={filters?.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-col sm:flex-row gap-4 lg:flex-1">
          <Select
            placeholder="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            className="sm:w-40"
          />

          <Select
            placeholder="Report Type"
            options={reportTypeOptions}
            value={filters?.reportType}
            onChange={(value) => handleFilterChange('reportType', value)}
            className="sm:w-44"
          />

          <Select
            placeholder="Data Source"
            options={dataSourceOptions}
            value={filters?.dataSource}
            onChange={(value) => handleFilterChange('dataSource', value)}
            className="sm:w-40"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {hasActiveFilters && (
            <Button
              variant="outline"
              onClick={handleClearFilters}
              iconName="X"
              iconPosition="left"
              className="whitespace-nowrap"
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-text-secondary">Active filters:</span>
            {filters?.searchTerm && (
              <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-sm">
                <Icon name="Search" size={12} />
                <span>"{filters?.searchTerm}"</span>
                <button
                  onClick={() => handleFilterChange('searchTerm', '')}
                  className="ml-1 hover:text-accent/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.dateRange !== 'all' && (
              <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-sm">
                <Icon name="Calendar" size={12} />
                <span>{dateRangeOptions?.find(opt => opt?.value === filters?.dateRange)?.label}</span>
                <button
                  onClick={() => handleFilterChange('dateRange', 'all')}
                  className="ml-1 hover:text-accent/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.reportType !== 'all' && (
              <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-sm">
                <Icon name="FileText" size={12} />
                <span>{reportTypeOptions?.find(opt => opt?.value === filters?.reportType)?.label}</span>
                <button
                  onClick={() => handleFilterChange('reportType', 'all')}
                  className="ml-1 hover:text-accent/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.dataSource !== 'all' && (
              <div className="flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent rounded-md text-sm">
                <Icon name="Database" size={12} />
                <span>{dataSourceOptions?.find(opt => opt?.value === filters?.dataSource)?.label}</span>
                <button
                  onClick={() => handleFilterChange('dataSource', 'all')}
                  className="ml-1 hover:text-accent/70"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportFilters;