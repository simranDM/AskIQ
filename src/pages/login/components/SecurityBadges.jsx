import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const badges = [
    {
      id: 1,
      name: "SOC 2 Type II",
      description: "Security & Availability",
      icon: "Shield"
    },
    {
      id: 2,
      name: "ISO 27001",
      description: "Information Security",
      icon: "Award"
    },
    {
      id: 3,
      name: "PCI DSS",
      description: "Payment Card Industry",
      icon: "CreditCard"
    },
    {
      id: 4,
      name: "GDPR Compliant",
      description: "Data Protection",
      icon: "Lock"
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="text-center mb-4">
        <p className="text-xs text-text-secondary font-medium">
          Trusted by Financial Institutions Worldwide
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {badges?.map((badge) => (
          <div
            key={badge?.id}
            className="flex flex-col items-center p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors duration-150"
          >
            <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center mb-2">
              <Icon name={badge?.icon} size={16} className="text-success" />
            </div>
            <div className="text-center">
              <div className="text-xs font-semibold text-text-primary">
                {badge?.name}
              </div>
              <div className="text-xs text-text-secondary">
                {badge?.description}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center">
        <p className="text-xs text-text-secondary">
          Bank-grade security with 256-bit SSL encryption
        </p>
      </div>
    </div>
  );
};

export default SecurityBadges;