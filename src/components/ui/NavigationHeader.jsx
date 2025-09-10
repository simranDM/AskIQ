import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import UserContextMenu from './UserContextMenu';
import SecurityIndicator from './SecurityIndicator';

const NavigationHeader = ({ 
  user = { name: 'John Doe', email: 'john.doe@askiq.com', role: 'Analyst' },
  securityStatus = { isSecure: true, encryptionLevel: 'TLS 1.3', connectionType: 'Encrypted' },
  onNavigate,
  onSignOut
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { 
      label: 'Dashboard', 
      path: '/dashboard', 
      icon: 'BarChart3',
      tooltip: 'Create queries and analyze data'
    },
    { 
      label: 'Reports', 
      path: '/reports', 
      icon: 'FileText',
      tooltip: 'Manage saved analysis and reports'
    },
    { 
      label: 'Settings', 
      path: '/settings', 
      icon: 'Settings',
      tooltip: 'User preferences and configuration'
    }
  ];

  const handleNavigation = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      navigate(path);
    }
    setIsMobileMenuOpen(false);
  };

  const handleSignOut = () => {
    if (onSignOut) {
      onSignOut();
    } else {
      navigate('/login');
    }
    setIsMobileMenuOpen(false);
  };

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-surface border-b border-border shadow-elevation-1">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Zap" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-primary">AskIQ</span>
              <span className="text-xs text-text-secondary -mt-1">Data Visualization & Insights Platform</span>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                isActiveRoute(item?.path)
                  ? 'text-accent bg-accent/10' :'text-text-primary hover:text-accent hover:bg-accent/5'
              }`}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Security Indicator - Hidden on mobile */}
          <div className="hidden lg:block">
            <SecurityIndicator 
              connectionStatus={securityStatus?.isSecure ? 'secure' : 'insecure'}
              encryptionLevel={securityStatus?.encryptionLevel}
            />
          </div>

          {/* User Context Menu */}
          <UserContextMenu 
            user={user}
            onSettingsClick={() => handleNavigation('/settings')}
            onSignOut={handleSignOut}
          />

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-text-primary hover:text-accent hover:bg-accent/5 transition-colors duration-150"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
          </button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 bottom-0 bg-surface border-t border-border shadow-elevation-3 z-[1020]">
          <nav className="flex flex-col p-4 space-y-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-150 ${
                  isActiveRoute(item?.path)
                    ? 'text-accent bg-accent/10' :'text-text-primary hover:text-accent hover:bg-accent/5'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <div>
                  <div className="font-medium">{item?.label}</div>
                  <div className="text-xs text-text-secondary">{item?.tooltip}</div>
                </div>
              </button>
            ))}
            
            {/* Mobile Security Status */}
            <div className="pt-4 mt-4 border-t border-border">
              <SecurityIndicator 
                connectionStatus={securityStatus?.isSecure ? 'secure' : 'insecure'}
                encryptionLevel={securityStatus?.encryptionLevel}
                compact={true}
              />
            </div>

            {/* Mobile Sign Out */}
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-error hover:bg-error/5 transition-colors duration-150 mt-4"
            >
              <Icon name="LogOut" size={20} />
              <span className="font-medium">Sign Out</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavigationHeader;