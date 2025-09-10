import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import QueryContext from './components/QueryContext';
import ChartVisualization from './components/ChartVisualization';
import DataSummary from './components/DataSummary';
import ExportControls from './components/ExportControls';
import DataTable from './components/DataTable';
import ProcessingIndicator from './components/ProcessingIndicator';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const QueryResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentQuery, setCurrentQuery] = useState("Show me the monthly revenue trends for Q3 2024 compared to Q3 2023");
  const [chartType, setChartType] = useState('bar');
  const [showMobileTable, setShowMobileTable] = useState(false);
  const [queryData, setQueryData] = useState(null);

  // Mock user data
  const user = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@askiq.com',
    role: 'Senior Financial Analyst'
  };

  const securityStatus = {
    isSecure: true,
    encryptionLevel: 'TLS 1.3',
    connectionType: 'Encrypted'
  };

  // Enhanced query processing on component mount
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams?.get('query');
    const requestedChartType = queryParams?.get('chartType') || 'bar';
    
    if (query) {
      setCurrentQuery(decodeURIComponent(query));
      setChartType(requestedChartType === 'auto' ? 'bar' : requestedChartType);
      simulateProcessing();
    } else {
      // Default processing for direct navigation
      simulateProcessing();
    }
  }, [location?.search]);

  const simulateProcessing = () => {
    setIsProcessing(true);
    setProcessingProgress(0);
    setQueryData(null);
    
    const interval = setInterval(() => {
      setProcessingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          // Simulate data loading after processing
          setTimeout(() => {
            setQueryData([
              { month: 'Jul 2023', revenue2023: 2400000, revenue2024: 2800000, growth: 16.7 },
              { month: 'Aug 2023', revenue2023: 2600000, revenue2024: 3100000, growth: 19.2 },
              { month: 'Sep 2023', revenue2023: 2800000, revenue2024: 3300000, growth: 17.9 }
            ]);
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSignOut = () => {
    navigate('/login');
  };

  const handleModifyQuery = (newQuery) => {
    if (newQuery) {
      setCurrentQuery(newQuery);
      simulateProcessing();
    } else {
      navigate('/dashboard');
    }
  };

  const handleRerunQuery = () => {
    simulateProcessing();
  };

  const handleChartTypeChange = (newType) => {
    setChartType(newType);
  };

  const handleExportPDF = async () => {
    console.log('Exporting PDF report...');
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('PDF export completed');
  };

  const handleExportCSV = async () => {
    console.log('Exporting CSV data...');
    // Simulate export delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('CSV export completed');
  };

  const handleSaveQuery = () => {
    console.log('Saving query to recent history...');
    // Add to recent queries logic
  };

  const handleCreateDashboard = () => {
    console.log('Creating dashboard widget...');
    navigate('/dashboard?widget=new');
  };

  const handleMetricClick = (metric) => {
    console.log('Metric clicked:', metric);
    // Could drill down into specific metric details
  };

  const handleRowClick = (row) => {
    console.log('Table row clicked:', row);
    // Could show detailed view of the data point
  };

  const handleCancelProcessing = () => {
    setIsProcessing(false);
    setProcessingProgress(0);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader
        user={user}
        securityStatus={securityStatus}
        onNavigate={handleNavigation}
        onSignOut={handleSignOut}
      />
      {/* Processing Indicator */}
      <ProcessingIndicator
        isProcessing={isProcessing}
        progress={processingProgress}
        onCancel={handleCancelProcessing}
      />
      {/* Main Content */}
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8">
            <div className="mb-4 lg:mb-0">
              <div className="flex items-center space-x-2 mb-2">
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ArrowLeft"
                  iconPosition="left"
                  onClick={() => navigate('/dashboard')}
                >
                  Back to Dashboard
                </Button>
              </div>
              <h1 className="text-3xl font-bold text-text-primary mb-2">
                Query Results
              </h1>
              <p className="text-text-secondary">
                AI-powered analysis and visualization of your financial data
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-text-secondary">
                <Icon name="Clock" size={16} />
                <span>Generated at {new Date()?.toLocaleTimeString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-success">
                <Icon name="CheckCircle" size={16} />
                <span>Analysis Complete</span>
              </div>
            </div>
          </div>

          {/* Query Context */}
          <QueryContext
            originalQuery={currentQuery}
            onModifyQuery={handleModifyQuery}
            onRerunQuery={handleRerunQuery}
          />

          {/* Data Summary */}
          <DataSummary
            onMetricClick={handleMetricClick}
          />

          {/* Chart Visualization with Enhanced Props */}
          <ChartVisualization
            data={queryData}
            initialChartType={chartType}
            onChartTypeChange={handleChartTypeChange}
            onExportChart={handleExportPDF}
            onDrillDown={(data) => console.log('Drilling down:', data)}
          />

          {/* Export Controls */}
          <ExportControls
            onExportPDF={handleExportPDF}
            onExportCSV={handleExportCSV}
            onExportExcel={handleExportCSV}
            onSaveQuery={handleSaveQuery}
            onCreateDashboard={handleCreateDashboard}
          />

          {/* Data Table - Desktop */}
          <div className="hidden lg:block">
            <DataTable
              onRowClick={handleRowClick}
              onSort={(column, direction) => console.log('Sorting:', column, direction)}
              onFilter={(filters) => console.log('Filtering:', filters)}
            />
          </div>

          {/* Mobile Table Toggle */}
          <div className="lg:hidden mb-6">
            <Button
              variant="outline"
              fullWidth
              iconName={showMobileTable ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
              onClick={() => setShowMobileTable(!showMobileTable)}
            >
              {showMobileTable ? 'Hide' : 'Show'} Detailed Data
            </Button>
          </div>

          {/* Data Table - Mobile */}
          {showMobileTable && (
            <div className="lg:hidden">
              <DataTable
                onRowClick={handleRowClick}
                onSort={(column, direction) => console.log('Sorting:', column, direction)}
                onFilter={(filters) => console.log('Filtering:', filters)}
              />
            </div>
          )}

          {/* Additional Actions */}
          <div className="mt-8 p-6 bg-muted rounded-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="mb-4 md:mb-0">
                <h3 className="text-lg font-semibold text-text-primary mb-1">
                  Need More Insights?
                </h3>
                <p className="text-sm text-text-secondary">
                  Explore additional analysis options or create new queries
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                <Button
                  variant="outline"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={() => navigate('/dashboard')}
                >
                  New Query
                </Button>
                <Button
                  variant="outline"
                  iconName="BarChart3"
                  iconPosition="left"
                  onClick={() => navigate('/reports')}
                >
                  View Reports
                </Button>
                <Button
                  variant="default"
                  iconName="Zap"
                  iconPosition="left"
                  onClick={handleRerunQuery}
                >
                  Refine Analysis
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default QueryResults;