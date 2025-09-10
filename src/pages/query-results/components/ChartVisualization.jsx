import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ChartVisualization = ({ 
  data = [],
  onChartTypeChange,
  onExportChart,
  onDrillDown,
  initialChartType = 'bar'
}) => {
  const [chartType, setChartType] = useState(initialChartType);
  const [timeRange, setTimeRange] = useState('3months');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Enhanced mock data with more variety
  const mockData = data?.length > 0 ? data : [
    { month: 'Jul 2023', revenue2023: 2400000, revenue2024: 2800000, growth: 16.7, transactions: 4200, customers: 1850 },
    { month: 'Aug 2023', revenue2023: 2600000, revenue2024: 3100000, growth: 19.2, transactions: 4650, customers: 2100 },
    { month: 'Sep 2023', revenue2023: 2800000, revenue2024: 3300000, growth: 17.9, transactions: 4900, customers: 2250 },
    { month: 'Jul 2024', revenue2023: 2400000, revenue2024: 2800000, growth: 16.7, transactions: 5200, customers: 2400 },
    { month: 'Aug 2024', revenue2023: 2600000, revenue2024: 3100000, growth: 19.2, transactions: 5650, customers: 2650 },
    { month: 'Sep 2024', revenue2023: 2800000, revenue2024: 3300000, growth: 17.9, transactions: 5900, customers: 2850 }
  ];

  const pieData = [
    { name: 'Q3 2023', value: 7800000, color: '#0A1F44' },
    { name: 'Q3 2024', value: 9200000, color: '#FF7A00' }
  ];

  const chartTypeOptions = [
    { value: 'bar', label: 'Bar Chart' },
    { value: 'line', label: 'Line Chart' },
    { value: 'pie', label: 'Pie Chart' },
    { value: 'area', label: 'Area Chart' }
  ];

  const timeRangeOptions = [
    { value: '1month', label: 'Last Month' },
    { value: '3months', label: 'Last 3 Months' },
    { value: '6months', label: 'Last 6 Months' },
    { value: '1year', label: 'Last Year' }
  ];

  useEffect(() => {
    if (initialChartType && initialChartType !== chartType) {
      setChartType(initialChartType);
    }
  }, [initialChartType]);

  // Add loading simulation for better UX
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [chartType, data]);

  const handleChartTypeChange = (newType) => {
    setIsLoading(true);
    setTimeout(() => {
      setChartType(newType);
      setIsLoading(false);
      if (onChartTypeChange) {
        onChartTypeChange(newType);
      }
    }, 500);
  };

  const renderChart = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
            <p className="text-text-secondary text-sm">Rendering visualization...</p>
          </div>
        </div>
      );
    }

    if (!mockData || mockData?.length === 0) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="flex flex-col items-center space-y-4 text-center">
            <Icon name="BarChart3" size={48} className="text-muted" />
            <div>
              <p className="text-text-primary font-medium">No Data Available</p>
              <p className="text-text-secondary text-sm">Please run a query to generate chart data</p>
            </div>
          </div>
        </div>
      );
    }

    const commonProps = {
      data: mockData,
      margin: { top: 20, right: 30, left: 20, bottom: 5 }
    };

    switch (chartType) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" stroke="#4A5568" fontSize={12} />
            <YAxis stroke="#4A5568" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value, name) => [
                name?.includes('revenue') ? `$${(value / 1000000)?.toFixed(1)}M` : value?.toLocaleString(),
                name?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())
              ]}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="revenue2023" 
              stroke="#0A1F44" 
              strokeWidth={3}
              name="2023 Revenue"
              dot={{ fill: '#0A1F44', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="revenue2024" 
              stroke="#FF7A00" 
              strokeWidth={3}
              name="2024 Revenue"
              dot={{ fill: '#FF7A00', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        );
      
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" stroke="#4A5568" fontSize={12} />
            <YAxis stroke="#4A5568" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value, name) => [
                name?.includes('revenue') ? `$${(value / 1000000)?.toFixed(1)}M` : value?.toLocaleString(),
                name?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())
              ]}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="revenue2023" 
              stackId="1" 
              stroke="#0A1F44" 
              fill="#0A1F44"
              fillOpacity={0.6}
              name="2023 Revenue"
            />
            <Area 
              type="monotone" 
              dataKey="revenue2024" 
              stackId="2" 
              stroke="#FF7A00" 
              fill="#FF7A00"
              fillOpacity={0.6}
              name="2024 Revenue"
            />
          </AreaChart>
        );
      
      case 'pie':
        return (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`$${(value / 1000000)?.toFixed(1)}M`, 'Revenue']}
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Legend />
          </PieChart>
        );
      
      default:
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="month" stroke="#4A5568" fontSize={12} />
            <YAxis stroke="#4A5568" fontSize={12} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFFFFF', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value, name) => [
                name?.includes('revenue') ? `$${(value / 1000000)?.toFixed(1)}M` : value?.toLocaleString(),
                name?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())
              ]}
            />
            <Legend />
            <Bar 
              dataKey="revenue2023" 
              fill="#0A1F44" 
              name="2023 Revenue"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="revenue2024" 
              fill="#FF7A00" 
              name="2024 Revenue"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );
    }
  };

  return (
    <div className={`bg-surface border border-border rounded-lg shadow-elevation-2 ${
      isFullscreen ? 'fixed inset-4 z-50' : 'mb-6'
    }`}>
      {/* Chart Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between p-6 border-b border-border">
        <div className="mb-4 lg:mb-0">
          <h2 className="text-xl font-semibold text-text-primary mb-1">
            Revenue Trends Analysis
          </h2>
          <p className="text-sm text-text-secondary">
            Q3 2024 vs Q3 2023 Monthly Comparison
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Select
              options={chartTypeOptions}
              value={chartType}
              onChange={handleChartTypeChange}
              placeholder="Chart Type"
              className="w-32"
            />
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              placeholder="Time Range"
              className="w-36"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName={isFullscreen ? "Minimize2" : "Maximize2"}
              onClick={() => setIsFullscreen(!isFullscreen)}
            />
            <Button
              variant="outline"
              size="sm"
              iconName="Download"
              iconPosition="left"
              onClick={onExportChart}
            >
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="p-6">
        <div className={`w-full ${isFullscreen ? 'h-[calc(100vh-200px)]' : 'h-96'}`}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart Insights */}
      {!isLoading && mockData?.length > 0 && (
        <div className="px-6 pb-6">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="TrendingUp" size={16} className="text-success" />
              <span className="text-sm font-medium text-text-primary">Key Insights</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-text-secondary">Average growth: +17.9%</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-text-secondary">Peak month: August 2024</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-text-secondary">Total increase: $1.4M</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChartVisualization;