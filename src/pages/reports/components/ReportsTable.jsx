import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ReportsTable = ({ 
  reports, 
  selectedReports, 
  onSelectReport, 
  onSelectAll, 
  onViewReport, 
  onEditReport, 
  onDuplicateReport, 
  onShareReport, 
  onDeleteReport,
  onSortChange,
  sortConfig 
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const handleSort = (column) => {
    const direction = sortConfig?.column === column && sortConfig?.direction === 'asc' ? 'desc' : 'asc';
    onSortChange({ column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.column !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-text-secondary" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-accent" />
      : <Icon name="ArrowDown" size={14} className="text-accent" />;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'private': { color: 'bg-gray-100 text-gray-700', icon: 'Lock' },
      'shared': { color: 'bg-blue-100 text-blue-700', icon: 'Users' },
      'public': { color: 'bg-green-100 text-green-700', icon: 'Globe' },
      'expired': { color: 'bg-red-100 text-red-700', icon: 'Clock' }
    };

    const config = statusConfig?.[status] || statusConfig?.private;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        {status?.charAt(0)?.toUpperCase() + status?.slice(1)}
      </span>
    );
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

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isAllSelected = reports?.length > 0 && selectedReports?.length === reports?.length;
  const isIndeterminate = selectedReports?.length > 0 && selectedReports?.length < reports?.length;

  return (
    <div className="bg-surface border border-border rounded-lg overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isIndeterminate}
                  onChange={(e) => onSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-accent transition-colors"
                >
                  Report Name
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('createdAt')}
                  className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-accent transition-colors"
                >
                  Created
                  {getSortIcon('createdAt')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => handleSort('dataSource')}
                  className="flex items-center gap-2 text-sm font-medium text-text-primary hover:text-accent transition-colors"
                >
                  Data Source
                  {getSortIcon('dataSource')}
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-sm font-medium text-text-primary">Chart Type</span>
              </th>
              <th className="text-left px-4 py-3">
                <span className="text-sm font-medium text-text-primary">Status</span>
              </th>
              <th className="text-right px-4 py-3">
                <span className="text-sm font-medium text-text-primary">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reports?.map((report) => (
              <tr
                key={report?.id}
                className={`hover:bg-muted/50 transition-colors ${
                  selectedReports?.includes(report?.id) ? 'bg-accent/5' : ''
                }`}
                onMouseEnter={() => setHoveredRow(report?.id)}
                onMouseLeave={() => setHoveredRow(null)}
              >
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedReports?.includes(report?.id)}
                    onChange={(e) => onSelectReport(report?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-text-primary">{report?.name}</span>
                    <span className="text-sm text-text-secondary truncate max-w-xs">
                      {report?.description}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-sm text-text-primary">{formatDate(report?.createdAt)}</span>
                    <span className="text-xs text-text-secondary">by {report?.createdBy}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Icon name="Database" size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-primary">{report?.dataSource}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Icon name={getChartTypeIcon(report?.chartType)} size={14} className="text-text-secondary" />
                    <span className="text-sm text-text-primary capitalize">{report?.chartType}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  {getStatusBadge(report?.status)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onViewReport(report?.id)}
                      iconName="Eye"
                      className="h-8 w-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditReport(report?.id)}
                      iconName="Edit"
                      className="h-8 w-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDuplicateReport(report?.id)}
                      iconName="Copy"
                      className="h-8 w-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onShareReport(report?.id)}
                      iconName="Share"
                      className="h-8 w-8 p-0"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteReport(report?.id)}
                      iconName="Trash2"
                      className="h-8 w-8 p-0 text-error hover:text-error"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden divide-y divide-border">
        {reports?.map((report) => (
          <div key={report?.id} className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1">
                <Checkbox
                  checked={selectedReports?.includes(report?.id)}
                  onChange={(e) => onSelectReport(report?.id, e?.target?.checked)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary mb-1">{report?.name}</h3>
                  <p className="text-sm text-text-secondary mb-2 line-clamp-2">{report?.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-text-secondary">
                    <span>{formatDate(report?.createdAt)}</span>
                    <span>•</span>
                    <span>by {report?.createdBy}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Icon name="Database" size={12} />
                      <span>{report?.dataSource}</span>
                    </div>
                  </div>
                </div>
              </div>
              {getStatusBadge(report?.status)}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name={getChartTypeIcon(report?.chartType)} size={14} className="text-text-secondary" />
                <span className="text-sm text-text-primary capitalize">{report?.chartType}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onViewReport(report?.id)}
                  iconName="Eye"
                  className="h-8 w-8 p-0"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEditReport(report?.id)}
                  iconName="Edit"
                  className="h-8 w-8 p-0"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onShareReport(report?.id)}
                  iconName="Share"
                  className="h-8 w-8 p-0"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteReport(report?.id)}
                  iconName="Trash2"
                  className="h-8 w-8 p-0 text-error hover:text-error"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Empty State */}
      {reports?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No reports found</h3>
          <p className="text-text-secondary mb-4">
            Create your first report or adjust your filters to see results.
          </p>
          <Button onClick={() => window.location.href = '/dashboard'}>
            Create New Report
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReportsTable;