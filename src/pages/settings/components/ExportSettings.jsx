import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox, CheckboxGroup } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const ExportSettings = () => {
  const [exportOptions, setExportOptions] = useState({
    queries: true,
    reports: true,
    connections: false,
    preferences: true,
    dashboards: true
  });

  const [exportFormat, setExportFormat] = useState('json');
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'json', label: 'JSON Format' },
    { value: 'csv', label: 'CSV Format' },
    { value: 'xlsx', label: 'Excel Format' },
    { value: 'pdf', label: 'PDF Report' }
  ];

  const exportStats = {
    savedQueries: 47,
    generatedReports: 23,
    savedConnections: 3,
    customDashboards: 8,
    totalDataSize: "2.4 MB"
  };

  const handleExportOptionChange = (option, checked) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: checked
    }));
  };

  const handleExportData = async () => {
    setIsExporting(true);
    
    // Mock export process
    setTimeout(() => {
      const exportData = {
        timestamp: new Date()?.toISOString(),
        user: "john.doe@askiq.com",
        format: exportFormat,
        data: exportOptions
      };
      
      // Create and download mock file
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `askiq-export-${new Date()?.toISOString()?.split('T')?.[0]}.${exportFormat}`;
      document.body?.appendChild(a);
      a?.click();
      document.body?.removeChild(a);
      URL.revokeObjectURL(url);
      
      setIsExporting(false);
    }, 2000);
  };

  const handleImportData = () => {
    // Mock import functionality
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.csv,.xlsx';
    input.onchange = (e) => {
      const file = e?.target?.files?.[0];
      if (file) {
        console.log('Importing file:', file?.name);
        // Handle file import
      }
    };
    input?.click();
  };

  const getSelectedCount = () => {
    return Object.values(exportOptions)?.filter(Boolean)?.length;
  };

  const getEstimatedSize = () => {
    let size = 0;
    if (exportOptions?.queries) size += 1.2;
    if (exportOptions?.reports) size += 0.8;
    if (exportOptions?.connections) size += 0.1;
    if (exportOptions?.preferences) size += 0.05;
    if (exportOptions?.dashboards) size += 0.25;
    return size?.toFixed(2);
  };

  return (
    <div className="space-y-8">
      {/* Export Data */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Export Your Data</h3>
        
        <div className="space-y-6">
          {/* Data Selection */}
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-4">Select Data to Export</h4>
            <CheckboxGroup>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Saved Queries"
                    description="All your saved SQL queries and natural language queries"
                    checked={exportOptions?.queries}
                    onChange={(e) => handleExportOptionChange('queries', e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground">{exportStats?.savedQueries} items</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Generated Reports"
                    description="All reports and visualizations you've created"
                    checked={exportOptions?.reports}
                    onChange={(e) => handleExportOptionChange('reports', e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground">{exportStats?.generatedReports} items</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Database Connections"
                    description="Saved connection configurations (passwords excluded)"
                    checked={exportOptions?.connections}
                    onChange={(e) => handleExportOptionChange('connections', e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground">{exportStats?.savedConnections} items</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="User Preferences"
                    description="Your personalized settings and configurations"
                    checked={exportOptions?.preferences}
                    onChange={(e) => handleExportOptionChange('preferences', e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground">Settings</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Custom Dashboards"
                    description="Your personalized dashboard layouts and configurations"
                    checked={exportOptions?.dashboards}
                    onChange={(e) => handleExportOptionChange('dashboards', e?.target?.checked)}
                  />
                  <span className="text-xs text-muted-foreground">{exportStats?.customDashboards} items</span>
                </div>
              </div>
            </CheckboxGroup>
          </div>

          {/* Export Format */}
          <Select
            label="Export Format"
            description="Choose the format for your exported data"
            options={formatOptions}
            value={exportFormat}
            onChange={setExportFormat}
          />

          {/* Export Summary */}
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-card-foreground">Export Summary</span>
              <Icon name="Download" size={16} className="text-muted-foreground" />
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-muted-foreground">Selected Items</p>
                <p className="font-medium text-card-foreground">{getSelectedCount()} categories</p>
              </div>
              <div>
                <p className="text-muted-foreground">Estimated Size</p>
                <p className="font-medium text-card-foreground">{getEstimatedSize()} MB</p>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <Button
            iconName="Download"
            iconPosition="left"
            onClick={handleExportData}
            loading={isExporting}
            disabled={getSelectedCount() === 0}
            fullWidth
          >
            {isExporting ? 'Preparing Export...' : 'Export Selected Data'}
          </Button>
        </div>
      </div>
      {/* Import Data */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Import Data</h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Import Considerations</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Importing data will merge with your existing data. Duplicate items may be created. 
                  We recommend exporting your current data as a backup before importing.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <Icon name="Upload" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-sm font-medium text-card-foreground mb-2">Import Your AskIQ Data</p>
            <p className="text-xs text-muted-foreground mb-4">
              Upload a previously exported file to restore your queries, reports, and settings
            </p>
            <Button
              variant="outline"
              iconName="Upload"
              iconPosition="left"
              onClick={handleImportData}
            >
              Choose File to Import
            </Button>
          </div>

          <div className="text-xs text-muted-foreground">
            <p className="font-medium mb-1">Supported formats:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>JSON files exported from AskIQ</li>
              <li>CSV files with query data</li>
              <li>Excel files with structured data</li>
            </ul>
          </div>
        </div>
      </div>
      {/* Data Management */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Data Management</h3>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg text-center">
              <Icon name="Database" size={24} className="text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-card-foreground">Total Storage</p>
              <p className="text-lg font-bold text-primary">{exportStats?.totalDataSize}</p>
            </div>
            
            <div className="p-4 border border-border rounded-lg text-center">
              <Icon name="FileText" size={24} className="text-accent mx-auto mb-2" />
              <p className="text-sm font-medium text-card-foreground">Saved Queries</p>
              <p className="text-lg font-bold text-accent">{exportStats?.savedQueries}</p>
            </div>
            
            <div className="p-4 border border-border rounded-lg text-center">
              <Icon name="BarChart3" size={24} className="text-success mx-auto mb-2" />
              <p className="text-sm font-medium text-card-foreground">Reports</p>
              <p className="text-lg font-bold text-success">{exportStats?.generatedReports}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="outline" iconName="Trash2" iconPosition="left">
              Clear All Data
            </Button>
            <Button variant="outline" iconName="Archive" iconPosition="left">
              Archive Old Queries
            </Button>
            <Button variant="outline" iconName="RefreshCw" iconPosition="left">
              Sync with Cloud
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportSettings;