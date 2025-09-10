import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityIndicators = () => {
  const securityFeatures = [
    {
      id: 1,
      icon: "Lock",
      title: "256-bit SSL Encryption",
      description: "All data transmissions are encrypted"
    },
    {
      id: 2,
      icon: "Shield",
      title: "Multi-Factor Authentication",
      description: "Additional security layers available"
    },
    {
      id: 3,
      icon: "Eye",
      title: "Privacy Protected",
      description: "Your data never leaves our secure servers"
    }
  ];

  return (
    <div className="mt-8">
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 rounded-full">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-sm font-medium text-success">Secure Connection</span>
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {securityFeatures?.map((feature) => (
          <div
            key={feature?.id}
            className="flex flex-col items-center text-center p-4 bg-surface border border-border rounded-lg hover:shadow-elevation-2 transition-all duration-150"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name={feature?.icon} size={20} className="text-primary" />
            </div>
            <h4 className="text-sm font-semibold text-text-primary mb-1">
              {feature?.title}
            </h4>
            <p className="text-xs text-text-secondary">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <p className="text-xs text-text-secondary">
          Protected by enterprise-grade security protocols trusted by leading financial institutions
        </p>
      </div>
    </div>
  );
};

export default SecurityIndicators;