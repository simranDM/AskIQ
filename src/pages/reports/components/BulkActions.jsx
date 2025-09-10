import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const BulkActions = ({ 
  selectedCount, 
  onBulkExport, 
  onBulkShare, 
  onBulkDelete, 
  onClearSelection 
}) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [shareExpiry, setShareExpiry] = useState('7days');

  const exportFormatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'xlsx', label: 'Excel Workbook' },
    { value: 'json', label: 'JSON Data' }
  ];

  const shareExpiryOptions = [
    { value: '1day', label: '1 Day' },
    { value: '7days', label: '7 Days' },
    { value: '30days', label: '30 Days' },
    { value: 'never', label: 'Never Expires' }
  ];

  const handleBulkExport = () => {
    onBulkExport(exportFormat);
  };

  const handleBulkShare = () => {
    onBulkShare(shareExpiry);
  };

  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Selection Info */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Icon name="CheckSquare" size={20} className="text-accent" />
            <span className="font-medium text-text-primary">
              {selectedCount} report{selectedCount !== 1 ? 's' : ''} selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconPosition="left"
            className="text-text-secondary hover:text-text-primary"
          >
            Clear Selection
          </Button>
        </div>

        {/* Bulk Actions */}
        <div className="flex flex-col sm:flex-row gap-3 lg:ml-auto">
          {/* Export Section */}
          <div className="flex items-center gap-2">
            <Select
              options={exportFormatOptions}
              value={exportFormat}
              onChange={setExportFormat}
              className="w-36"
            />
            <Button
              variant="outline"
              onClick={handleBulkExport}
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
          </div>

          {/* Share Section */}
          <div className="flex items-center gap-2">
            <Select
              options={shareExpiryOptions}
              value={shareExpiry}
              onChange={setShareExpiry}
              className="w-32"
            />
            <Button
              variant="outline"
              onClick={handleBulkShare}
              iconName="Share"
              iconPosition="left"
            >
              Share
            </Button>
          </div>

          {/* Delete Action */}
          <Button
            variant="destructive"
            onClick={onBulkDelete}
            iconName="Trash2"
            iconPosition="left"
          >
            Delete
          </Button>
        </div>
      </div>

      {/* Bulk Action Description */}
      <div className="mt-3 pt-3 border-t border-accent/20">
        <div className="flex items-start gap-2">
          <Icon name="Info" size={16} className="text-accent mt-0.5" />
          <div className="text-sm text-text-secondary">
            <p className="mb-1">
              <strong>Export:</strong> Download selected reports in your chosen format. 
              Large exports may take a few minutes to process.
            </p>
            <p className="mb-1">
              <strong>Share:</strong> Generate secure sharing links for selected reports. 
              Links will expire based on your selected timeframe.
            </p>
            <p>
              <strong>Delete:</strong> Permanently remove selected reports. 
              This action cannot be undone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;