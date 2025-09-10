import React, { useState } from 'react';
import Icon from '../AppIcon';

const SecurityIndicator = ({ 
  connectionStatus = 'secure',
  encryptionLevel = 'TLS 1.3',
  compact = false
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const getSecurityConfig = () => {
    switch (connectionStatus) {
      case 'secure':
        return {
          icon: 'Shield',
          color: 'text-success',
          bgColor: 'bg-success/10',
          status: 'Secure Connection',
          description: 'Your connection is encrypted and secure'
        };
      case 'warning':
        return {
          icon: 'ShieldAlert',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          status: 'Connection Warning',
          description: 'Connection security may be compromised'
        };
      case 'insecure':
        return {
          icon: 'ShieldX',
          color: 'text-error',
          bgColor: 'bg-error/10',
          status: 'Insecure Connection',
          description: 'Your connection is not secure'
        };
      default:
        return {
          icon: 'Shield',
          color: 'text-success',
          bgColor: 'bg-success/10',
          status: 'Secure Connection',
          description: 'Your connection is encrypted and secure'
        };
    }
  };

  const securityConfig = getSecurityConfig();

  if (compact) {
    return (
      <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-muted">
        <Icon 
          name={securityConfig?.icon} 
          size={16} 
          className={securityConfig?.color}
        />
        <div className="text-xs">
          <div className={`font-medium ${securityConfig?.color}`}>
            {securityConfig?.status}
          </div>
          <div className="text-muted-foreground">
            {encryptionLevel}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDetails(!showDetails)}
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors duration-150 ${
          securityConfig?.bgColor
        } hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2`}
        title="Click for security details"
      >
        <Icon 
          name={securityConfig?.icon} 
          size={14} 
          className={securityConfig?.color}
        />
        <span className={`text-xs font-medium ${securityConfig?.color}`}>
          Secure
        </span>
        <Icon 
          name="ChevronDown" 
          size={12} 
          className={`${securityConfig?.color} transition-transform duration-150 ${
            showDetails ? 'rotate-180' : ''
          }`}
        />
      </button>
      {/* Security Details Tooltip */}
      {showDetails && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-popover border border-border rounded-lg shadow-elevation-3 z-[1010] animate-fade-in">
          <div className="p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className={`p-2 rounded-lg ${securityConfig?.bgColor}`}>
                <Icon 
                  name={securityConfig?.icon} 
                  size={20} 
                  className={securityConfig?.color}
                />
              </div>
              <div>
                <div className={`font-medium ${securityConfig?.color}`}>
                  {securityConfig?.status}
                </div>
                <div className="text-xs text-muted-foreground">
                  {securityConfig?.description}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Encryption:</span>
                <span className="font-medium text-popover-foreground">{encryptionLevel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Protocol:</span>
                <span className="font-medium text-popover-foreground">HTTPS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Certificate:</span>
                <span className="font-medium text-success">Valid</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Verified:</span>
                <span className="font-medium text-popover-foreground">Just now</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Info" size={12} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  All data transmissions are encrypted end-to-end
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityIndicator;