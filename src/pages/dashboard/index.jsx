import React from 'react';
import NavigationHeader from '../../components/ui/NavigationHeader';
import DatabaseConnection from './components/DatabaseConnection';
import QueryInterface from './components/QueryInterface';
import InsightsPanel from './components/InsightsPanel';

const Dashboard = () => {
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

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        user={user}
        securityStatus={securityStatus}
      />
      
      <main className="pt-16">
        <div className="max-w-[1920px] mx-auto p-6">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-text-primary mb-2">
              Financial Intelligence Dashboard
            </h1>
            <p className="text-muted-foreground">
              Transform your data into actionable insights with natural language queries and AI-powered analysis.
            </p>
          </div>

          {/* Three Panel Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
            {/* Left Panel - Database Connection */}
            <div className="lg:col-span-4 xl:col-span-3">
              <DatabaseConnection />
            </div>

            {/* Center Panel - Query Interface */}
            <div className="lg:col-span-4 xl:col-span-5">
              <QueryInterface />
            </div>

            {/* Right Panel - Insights Panel */}
            <div className="lg:col-span-4 xl:col-span-4">
              <InsightsPanel />
            </div>
          </div>

          {/* Mobile Responsive Message */}
          <div className="lg:hidden mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm font-medium text-primary">Mobile Optimization</span>
            </div>
            <p className="text-xs text-muted-foreground">
              For the best experience with complex database operations and data visualization, 
              we recommend using AskIQ on a desktop or tablet device.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;