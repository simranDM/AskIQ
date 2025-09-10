import React from 'react';
import Icon from '../../../components/AppIcon';

const ReportStats = ({ reports }) => {
  const totalReports = reports?.length;
  const sharedReports = reports?.filter(report => report?.status === 'shared' || report?.status === 'public')?.length;
  const privateReports = reports?.filter(report => report?.status === 'private')?.length;
  
  // Calculate reports created this month
  const currentMonth = new Date()?.getMonth();
  const currentYear = new Date()?.getFullYear();
  const thisMonthReports = reports?.filter(report => {
    const reportDate = new Date(report.createdAt);
    return reportDate?.getMonth() === currentMonth && reportDate?.getFullYear() === currentYear;
  })?.length;

  // Calculate most used chart type
  const chartTypeCounts = reports?.reduce((acc, report) => {
    acc[report.chartType] = (acc?.[report?.chartType] || 0) + 1;
    return acc;
  }, {});
  
  const mostUsedChartType = Object.entries(chartTypeCounts)?.reduce((a, b) => 
    chartTypeCounts?.[a?.[0]] > chartTypeCounts?.[b?.[0]] ? a : b, ['bar', 0]
  )?.[0];

  const stats = [
    {
      label: 'Total Reports',
      value: totalReports,
      icon: 'FileText',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Shared Reports',
      value: sharedReports,
      icon: 'Share',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Private Reports',
      value: privateReports,
      icon: 'Lock',
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    },
    {
      label: 'This Month',
      value: thisMonthReports,
      icon: 'Calendar',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  return (
    <div className="bg-surface border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Report Statistics</h3>
        <Icon name="BarChart3" size={20} className="text-text-secondary" />
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats?.map((stat, index) => (
          <div key={index} className="text-center">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${stat?.bgColor} mb-2`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
            <div className="text-2xl font-bold text-text-primary">{stat?.value}</div>
            <div className="text-sm text-text-secondary">{stat?.label}</div>
          </div>
        ))}
      </div>
      {/* Additional Insights */}
      <div className="pt-4 border-t border-border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Icon name="TrendingUp" size={16} className="text-accent" />
            <span className="text-text-secondary">Most used chart type:</span>
            <span className="font-medium text-text-primary capitalize">{mostUsedChartType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="Clock" size={16} className="text-accent" />
            <span className="text-text-secondary">Average creation time:</span>
            <span className="font-medium text-text-primary">2.3 minutes</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportStats;