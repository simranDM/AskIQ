import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import Button from '../../components/ui/Button';

import ReportFilters from './components/ReportFilters';
import ReportsTable from './components/ReportsTable';
import ReportPreview from './components/ReportPreview';
import BulkActions from './components/BulkActions';
import ReportStats from './components/ReportStats';

const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [selectedReports, setSelectedReports] = useState([]);
  const [selectedReportForPreview, setSelectedReportForPreview] = useState(null);
  const [sortConfig, setSortConfig] = useState({ column: 'createdAt', direction: 'desc' });
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for reports
  const mockReports = [
    {
      id: 1,
      name: "Q4 2024 Revenue Analysis",
      description: "Comprehensive analysis of quarterly revenue performance across all business units with year-over-year comparisons and trend analysis.",
      createdAt: "2024-12-15T10:30:00Z",
      lastModified: "2024-12-20T14:45:00Z",
      createdBy: "Sarah Johnson",
      dataSource: "Production DB",
      chartType: "bar",
      status: "shared",
      query: "Show me quarterly revenue by business unit for 2024",
      stats: { recordCount: 15420, executionTime: "1.2s" }
    },
    {
      id: 2,
      name: "Customer Risk Assessment",
      description: "Risk profiling analysis for high-value customers including credit scores, transaction patterns, and default probability calculations.",
      createdAt: "2024-12-10T09:15:00Z",
      lastModified: "2024-12-18T11:20:00Z",
      createdBy: "Michael Chen",
      dataSource: "Analytics DB",
      chartType: "scatter",
      status: "private",
      query: "Analyze customer risk profiles for accounts over $100K",
      stats: { recordCount: 8750, executionTime: "2.1s" }
    },
    {
      id: 3,
      name: "Compliance Audit Report",
      description: "Monthly compliance audit results showing regulatory adherence metrics, violation tracking, and remediation status across all departments.",
      createdAt: "2024-12-05T16:45:00Z",
      lastModified: "2024-12-12T08:30:00Z",
      createdBy: "Emily Rodriguez",
      dataSource: "Data Warehouse",
      chartType: "pie",
      status: "public",
      query: "Generate compliance metrics for December 2024",
      stats: { recordCount: 3200, executionTime: "0.8s" }
    },
    {
      id: 4,
      name: "Transaction Volume Trends",
      description: "Daily transaction volume analysis with seasonal adjustments, peak hour identification, and capacity planning recommendations.",
      createdAt: "2024-11-28T13:20:00Z",
      lastModified: "2024-12-01T10:15:00Z",
      createdBy: "David Park",
      dataSource: "Production DB",
      chartType: "line",
      status: "shared",
      query: "Show daily transaction volumes for the past 30 days",
      stats: { recordCount: 125000, executionTime: "3.5s" }
    },
    {
      id: 5,
      name: "Branch Performance Metrics",
      description: "Comparative analysis of branch performance including customer satisfaction, operational efficiency, and profitability metrics.",
      createdAt: "2024-11-25T11:10:00Z",
      lastModified: "2024-11-30T15:40:00Z",
      createdBy: "Lisa Thompson",
      dataSource: "Analytics DB",
      chartType: "table",
      status: "expired",
      query: "Compare branch performance metrics across all locations",
      stats: { recordCount: 450, executionTime: "1.0s" }
    },
    {
      id: 6,
      name: "Loan Portfolio Analysis",
      description: "Comprehensive loan portfolio review including default rates, interest rate sensitivity, and geographic distribution analysis.",
      createdAt: "2024-11-20T14:30:00Z",
      lastModified: "2024-11-28T09:25:00Z",
      createdBy: "Robert Kim",
      dataSource: "Data Warehouse",
      chartType: "area",
      status: "private",
      query: "Analyze loan portfolio performance and risk distribution",
      stats: { recordCount: 67800, executionTime: "4.2s" }
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setReports(mockReports);
      setFilteredReports(mockReports);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter and sort reports
  useEffect(() => {
    let filtered = [...reports];

    // Apply sorting
    filtered?.sort((a, b) => {
      const aValue = a?.[sortConfig?.column];
      const bValue = b?.[sortConfig?.column];
      
      if (sortConfig?.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredReports(filtered);
  }, [reports, sortConfig]);

  const handleFiltersChange = (filters) => {
    let filtered = [...reports];

    // Apply search filter
    if (filters?.searchTerm) {
      filtered = filtered?.filter(report =>
        report?.name?.toLowerCase()?.includes(filters?.searchTerm?.toLowerCase()) ||
        report?.description?.toLowerCase()?.includes(filters?.searchTerm?.toLowerCase())
      );
    }

    // Apply date range filter
    if (filters?.dateRange !== 'all') {
      const now = new Date();
      let startDate;

      switch (filters?.dateRange) {
        case 'today':
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case 'week':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'month':
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
        case 'quarter':
          startDate = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
          break;
        case 'year':
          startDate = new Date(now.getFullYear(), 0, 1);
          break;
        default:
          startDate = null;
      }

      if (startDate) {
        filtered = filtered?.filter(report => new Date(report.createdAt) >= startDate);
      }
    }

    // Apply report type filter
    if (filters?.reportType !== 'all') {
      // This would typically map to actual report categories
      // For now, we'll filter based on keywords in the description
      const typeKeywords = {
        'financial': ['revenue', 'financial', 'profit', 'loan'],
        'risk': ['risk', 'compliance', 'audit'],
        'compliance': ['compliance', 'audit', 'regulatory'],
        'performance': ['performance', 'metrics', 'analysis'],
        'custom': ['custom', 'query']
      };

      const keywords = typeKeywords?.[filters?.reportType] || [];
      if (keywords?.length > 0) {
        filtered = filtered?.filter(report =>
          keywords?.some(keyword =>
            report?.name?.toLowerCase()?.includes(keyword) ||
            report?.description?.toLowerCase()?.includes(keyword)
          )
        );
      }
    }

    // Apply data source filter
    if (filters?.dataSource !== 'all') {
      const sourceMap = {
        'production': 'Production DB',
        'analytics': 'Analytics DB',
        'warehouse': 'Data Warehouse',
        'external': 'External APIs'
      };

      const sourceName = sourceMap?.[filters?.dataSource];
      if (sourceName) {
        filtered = filtered?.filter(report => report?.dataSource === sourceName);
      }
    }

    setFilteredReports(filtered);
  };

  const handleClearFilters = () => {
    setFilteredReports(reports);
  };

  const handleSelectReport = (reportId, isSelected) => {
    if (isSelected) {
      setSelectedReports([...selectedReports, reportId]);
    } else {
      setSelectedReports(selectedReports?.filter(id => id !== reportId));
    }
  };

  const handleSelectAll = (isSelected) => {
    if (isSelected) {
      setSelectedReports(filteredReports?.map(report => report?.id));
    } else {
      setSelectedReports([]);
    }
  };

  const handleSortChange = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const handleViewReport = (reportId) => {
    navigate(`/query-results?reportId=${reportId}`);
  };

  const handleEditReport = (reportId) => {
    navigate(`/dashboard?editReport=${reportId}`);
  };

  const handleDuplicateReport = (reportId) => {
    const report = reports?.find(r => r?.id === reportId);
    if (report) {
      const duplicatedReport = {
        ...report,
        id: Date.now(),
        name: `${report?.name} (Copy)`,
        createdAt: new Date()?.toISOString(),
        createdBy: "Current User",
        status: "private"
      };
      setReports([duplicatedReport, ...reports]);
    }
  };

  const handleShareReport = (reportId) => {
    // Mock share functionality
    console.log('Sharing report:', reportId);
    alert('Share link generated successfully!');
  };

  const handleDeleteReport = (reportId) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      setReports(reports?.filter(report => report?.id !== reportId));
      setSelectedReports(selectedReports?.filter(id => id !== reportId));
    }
  };

  const handleBulkExport = (format) => {
    console.log(`Exporting ${selectedReports?.length} reports in ${format} format`);
    alert(`Exporting ${selectedReports?.length} reports in ${format?.toUpperCase()} format...`);
  };

  const handleBulkShare = (expiry) => {
    console.log(`Sharing ${selectedReports?.length} reports with ${expiry} expiry`);
    alert(`Generated sharing links for ${selectedReports?.length} reports (expires in ${expiry})`);
  };

  const handleBulkDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedReports?.length} reports?`)) {
      setReports(reports?.filter(report => !selectedReports?.includes(report?.id)));
      setSelectedReports([]);
    }
  };

  const handleClearSelection = () => {
    setSelectedReports([]);
  };

  const handleRowClick = (report) => {
    setSelectedReportForPreview(report);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationHeader 
          onNavigate={(path) => navigate(path)}
          onSignOut={() => navigate('/login')}
        />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-1/4 mb-6"></div>
              <div className="h-32 bg-muted rounded mb-6"></div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        onNavigate={(path) => navigate(path)}
        onSignOut={() => navigate('/login')}
      />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">Reports</h1>
              <p className="text-text-secondary">
                Manage and organize your saved analyses and generated insights
              </p>
            </div>
            <Button
              onClick={() => navigate('/dashboard')}
              iconName="Plus"
              iconPosition="left"
              className="mt-4 sm:mt-0"
            >
              Create New Report
            </Button>
          </div>

          {/* Report Statistics */}
          <ReportStats reports={filteredReports} />

          {/* Filters */}
          <ReportFilters
            onFiltersChange={handleFiltersChange}
            onClearFilters={handleClearFilters}
          />

          {/* Bulk Actions */}
          <BulkActions
            selectedCount={selectedReports?.length}
            onBulkExport={handleBulkExport}
            onBulkShare={handleBulkShare}
            onBulkDelete={handleBulkDelete}
            onClearSelection={handleClearSelection}
          />

          {/* Main Content Area */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Reports Table */}
            <div className="xl:col-span-2">
              <ReportsTable
                reports={filteredReports}
                selectedReports={selectedReports}
                onSelectReport={handleSelectReport}
                onSelectAll={handleSelectAll}
                onViewReport={handleViewReport}
                onEditReport={handleEditReport}
                onDuplicateReport={handleDuplicateReport}
                onShareReport={handleShareReport}
                onDeleteReport={handleDeleteReport}
                onSortChange={handleSortChange}
                sortConfig={sortConfig}
              />
            </div>

            {/* Report Preview Panel */}
            <div className="xl:col-span-1">
              <div className="sticky top-24">
                <ReportPreview
                  selectedReport={selectedReportForPreview}
                  onClose={() => setSelectedReportForPreview(null)}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;