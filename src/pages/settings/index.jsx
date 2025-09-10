import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from '../../components/ui/NavigationHeader';
import Icon from '../../components/AppIcon';
import AccountSettings from './components/AccountSettings';
import PreferencesSettings from './components/PreferencesSettings';
import SecuritySettings from './components/SecuritySettings';
import ConnectionsSettings from './components/ConnectionsSettings';
import ExportSettings from './components/ExportSettings';

const Settings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');

  const tabs = [
    {
      id: 'account',
      label: 'Account',
      icon: 'User',
      description: 'Profile information and authentication'
    },
    {
      id: 'preferences',
      label: 'Preferences',
      icon: 'Settings',
      description: 'Display and behavior settings'
    },
    {
      id: 'security',
      label: 'Security',
      icon: 'Shield',
      description: 'Security settings and active sessions'
    },
    {
      id: 'connections',
      label: 'Connections',
      icon: 'Database',
      description: 'Database connections and credentials'
    },
    {
      id: 'export',
      label: 'Data & Export',
      icon: 'Download',
      description: 'Export and import your data'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleSignOut = () => {
    navigate('/login');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return <AccountSettings />;
      case 'preferences':
        return <PreferencesSettings />;
      case 'security':
        return <SecuritySettings />;
      case 'connections':
        return <ConnectionsSettings />;
      case 'export':
        return <ExportSettings />;
      default:
        return <AccountSettings />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader 
        onNavigate={handleNavigation}
        onSignOut={handleSignOut}
      />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <Icon name="Settings" size={28} className="text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            </div>
            <p className="text-muted-foreground">
              Manage your account preferences, security settings, and data connections
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="bg-card rounded-lg border border-border p-2 sticky top-24">
                <nav className="space-y-1">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-150 ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-card-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon 
                        name={tab?.icon} 
                        size={20} 
                        className={activeTab === tab?.id ? 'text-primary-foreground' : 'text-muted-foreground'} 
                      />
                      <div className="flex-1">
                        <div className="font-medium">{tab?.label}</div>
                        <div className={`text-xs ${
                          activeTab === tab?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        }`}>
                          {tab?.description}
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>

                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="text-sm font-medium text-card-foreground mb-3">Quick Actions</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-card-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      <Icon name="BarChart3" size={16} />
                      <span>Go to Dashboard</span>
                    </button>
                    <button
                      onClick={() => navigate('/reports')}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-card-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      <Icon name="FileText" size={16} />
                      <span>View Reports</span>
                    </button>
                    <button
                      onClick={() => window.open('https://docs.askiq.com', '_blank')}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-card-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      <Icon name="HelpCircle" size={16} />
                      <span>Help & Support</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              <div className="bg-card rounded-lg border border-border">
                {/* Tab Header */}
                <div className="px-6 py-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={tabs?.find(tab => tab?.id === activeTab)?.icon || 'Settings'} 
                      size={24} 
                      className="text-primary" 
                    />
                    <div>
                      <h2 className="text-xl font-semibold text-card-foreground">
                        {tabs?.find(tab => tab?.id === activeTab)?.label}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {tabs?.find(tab => tab?.id === activeTab)?.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {renderTabContent()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;