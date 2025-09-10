import React from 'react';
import Icon from '../../../components/AppIcon';

const BrandHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-elevation-2">
            <Icon name="Zap" size={24} color="white" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-bold text-primary">AskIQ</h1>
            <p className="text-sm text-text-secondary -mt-1">Financial Intelligence</p>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          Welcome Back
        </h2>
        <p className="text-text-secondary">
          Sign in to access your financial data insights and analytics dashboard
        </p>
      </div>

      {/* Trust Indicators */}
      <div className="flex items-center justify-center space-x-6 mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={16} className="text-accent" />
          <span className="text-xs text-text-secondary">10,000+ Users</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Building2" size={16} className="text-accent" />
          <span className="text-xs text-text-secondary">500+ Banks</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Award" size={16} className="text-accent" />
          <span className="text-xs text-text-secondary">SOC 2 Certified</span>
        </div>
      </div>
    </div>
  );
};

export default BrandHeader;