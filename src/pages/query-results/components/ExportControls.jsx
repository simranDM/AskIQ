import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportControls = ({ 
  onExportPDF,
  onExportCSV,
  onExportExcel,
  onSaveQuery,
  onCreateDashboard
}) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [isExporting, setIsExporting] = useState(false);
  const [showSaveOptions, setShowSaveOptions] = useState(false);

  const exportOptions = [
    { value: 'pdf', label: 'PDF Report', icon: 'FileText' },
    { value: 'csv', label: 'CSV Data', icon: 'Database' },
    { value: 'excel', label: 'Excel Workbook', icon: 'Sheet' },
    { value: 'png', label: 'PNG Image', icon: 'Image' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      switch (exportFormat) {
        case 'pdf':
          if (onExportPDF) await onExportPDF();
          break;
        case 'csv':
          if (onExportCSV) await onExportCSV();
          break;
        case 'excel':
          if (onExportExcel) await onExportExcel();
          break;
        default:
          console.log(`Exporting as ${exportFormat}`);
      }
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSaveQuery = () => {
    if (onSaveQuery) {
      onSaveQuery();
    }
    setShowSaveOptions(false);
  };

  const handleCreateDashboard = () => {
    if (onCreateDashboard) {
      onCreateDashboard();
    }
    setShowSaveOptions(false);
  };

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6 shadow-elevation-1">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            Export & Save Options
          </h3>
          <p className="text-sm text-text-secondary">
            Download reports or save analysis for future reference
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Export Section */}
          <div className="flex items-center space-x-2">
            <Select
              options={exportOptions}
              value={exportFormat}
              onChange={setExportFormat}
              placeholder="Export Format"
              className="w-40"
            />
            <Button
              variant="default"
              iconName="Download"
              iconPosition="left"
              loading={isExporting}
              onClick={handleExport}
            >
              Export
            </Button>
          </div>

          {/* Save Section */}
          <div className="relative">
            <Button
              variant="outline"
              iconName="Save"
              iconPosition="left"
              onClick={() => setShowSaveOptions(!showSaveOptions)}
            >
              Save Analysis
            </Button>

            {showSaveOptions && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-elevation-3 z-10">
                <div className="py-2">
                  <button
                    onClick={handleSaveQuery}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-accent/5 hover:text-accent transition-colors duration-150"
                  >
                    <Icon name="Bookmark" size={16} />
                    <div className="text-left">
                      <div className="font-medium">Save Query</div>
                      <div className="text-xs text-muted-foreground">Add to recent queries</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={handleCreateDashboard}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-accent/5 hover:text-accent transition-colors duration-150"
                  >
                    <Icon name="Layout" size={16} />
                    <div className="text-left">
                      <div className="font-medium">Create Dashboard Widget</div>
                      <div className="text-xs text-muted-foreground">Add to dashboard</div>
                    </div>
                  </button>
                  
                  <button
                    onClick={() => setShowSaveOptions(false)}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-accent/5 hover:text-accent transition-colors duration-150"
                  >
                    <Icon name="Share2" size={16} />
                    <div className="text-left">
                      <div className="font-medium">Share Analysis</div>
                      <div className="text-xs text-muted-foreground">Generate shareable link</div>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-text-secondary mr-2">Quick Actions:</span>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Mail"
            iconPosition="left"
            onClick={() => console.log('Email report')}
          >
            Email Report
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Calendar"
            iconPosition="left"
            onClick={() => console.log('Schedule report')}
          >
            Schedule
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Copy"
            iconPosition="left"
            onClick={() => console.log('Copy link')}
          >
            Copy Link
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Printer"
            iconPosition="left"
            onClick={() => window.print()}
          >
            Print
          </Button>
        </div>
      </div>
      {/* Export Status */}
      {isExporting && (
        <div className="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="animate-spin">
              <Icon name="Loader2" size={16} className="text-accent" />
            </div>
            <span className="text-sm text-accent">
              Preparing {exportFormat?.toUpperCase()} export...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportControls;