import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const DatabaseConnection = () => {
  const [connectionMode, setConnectionMode] = useState('quick'); // 'quick' or 'advanced'
  const [selectedConnection, setSelectedConnection] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    dbType: 'postgresql',
    hostname: '',
    port: '5432',
    database: '',
    username: '',
    password: '',
    useSSL: true
  });

  const quickConnections = [
    {
      id: 'prod',
      name: 'Production DB',
      description: 'Main production database',
      status: 'active',
      icon: 'Database'
    },
    {
      id: 'analytics',
      name: 'Analytics DB',
      description: 'Data warehouse for reporting',
      status: 'active',
      icon: 'BarChart3'
    }
  ];

  const databaseTypes = [
    { value: 'postgresql', label: 'PostgreSQL' },
    { value: 'mysql', label: 'MySQL' },
    { value: 'snowflake', label: 'Snowflake' }
  ];

  const handleQuickConnect = async (connectionId) => {
    setSelectedConnection(connectionId);
    setIsConnecting(true);
    
    // Simulate connection process
    setTimeout(() => {
      setConnectionStatus('connected');
      setIsConnecting(false);
    }, 2000);
  };

  const handleTestConnection = async () => {
    setIsConnecting(true);
    
    // Simulate test connection
    setTimeout(() => {
      setConnectionStatus('tested');
      setIsConnecting(false);
    }, 1500);
  };

  const handleAdvancedConnect = async () => {
    setIsConnecting(true);
    
    // Simulate advanced connection
    setTimeout(() => {
      setConnectionStatus('connected');
      setIsConnecting(false);
    }, 2000);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-elevation-2 h-full">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Database Connection</h2>
          <div className="flex items-center space-x-2">
            <Icon 
              name={connectionStatus === 'connected' ? 'Wifi' : 'WifiOff'} 
              size={16} 
              className={connectionStatus === 'connected' ? 'text-success' : 'text-muted-foreground'} 
            />
            <span className={`text-sm ${connectionStatus === 'connected' ? 'text-success' : 'text-muted-foreground'}`}>
              {connectionStatus === 'connected' ? 'Connected' : 'Not Connected'}
            </span>
          </div>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-muted rounded-lg p-1">
          <button
            onClick={() => setConnectionMode('quick')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              connectionMode === 'quick' ?'bg-surface text-text-primary shadow-sm' :'text-muted-foreground hover:text-text-primary'
            }`}
          >
            Quick Connect
          </button>
          <button
            onClick={() => setConnectionMode('advanced')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              connectionMode === 'advanced' ?'bg-surface text-text-primary shadow-sm' :'text-muted-foreground hover:text-text-primary'
            }`}
          >
            Advanced Setup
          </button>
        </div>
      </div>
      <div className="p-6 flex-1 overflow-y-auto">
        {connectionMode === 'quick' ? (
          <div className="space-y-3">
            {quickConnections?.map((connection) => (
              <button
                key={connection?.id}
                onClick={() => handleQuickConnect(connection?.id)}
                disabled={connection?.status === 'maintenance' || isConnecting}
                className={`w-full p-4 border rounded-lg text-left transition-all duration-200 ${
                  selectedConnection === connection?.id
                    ? 'border-accent bg-accent/5' :'border-border hover:border-accent/50 hover:bg-accent/5'
                } ${
                  connection?.status === 'maintenance' ?'opacity-50 cursor-not-allowed' :'cursor-pointer'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    connection?.status === 'active' ? 'bg-success/10' : 'bg-warning/10'
                  }`}>
                    <Icon 
                      name={connection?.icon} 
                      size={20} 
                      className={connection?.status === 'active' ? 'text-success' : 'text-warning'} 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-text-primary">{connection?.name}</div>
                    <div className="text-sm text-muted-foreground">{connection?.description}</div>
                  </div>
                  {selectedConnection === connection?.id && isConnecting && (
                    <div className="animate-spin">
                      <Icon name="Loader2" size={16} className="text-accent" />
                    </div>
                  )}
                  {connection?.status === 'maintenance' && (
                    <Icon name="AlertTriangle" size={16} className="text-warning" />
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <Select
              label="Database Type"
              options={databaseTypes}
              value={formData?.dbType}
              onChange={(value) => handleInputChange('dbType', value)}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Hostname/IP"
                type="text"
                placeholder="localhost"
                value={formData?.hostname}
                onChange={(e) => handleInputChange('hostname', e?.target?.value)}
              />
              <Input
                label="Port"
                type="number"
                placeholder="5432"
                value={formData?.port}
                onChange={(e) => handleInputChange('port', e?.target?.value)}
              />
            </div>

            <Input
              label="Database Name"
              type="text"
              placeholder="financial_db"
              value={formData?.database}
              onChange={(e) => handleInputChange('database', e?.target?.value)}
            />

            <Input
              label="Username"
              type="text"
              placeholder="db_user"
              value={formData?.username}
              onChange={(e) => handleInputChange('username', e?.target?.value)}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData?.password}
                onChange={(e) => handleInputChange('password', e?.target?.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-8 text-muted-foreground hover:text-text-primary"
              >
                <Icon name={showPassword ? 'EyeOff' : 'Eye'} size={16} />
              </button>
            </div>

            <Checkbox
              label="Use TLS/SSL Encryption"
              description="Encrypt database connection for security"
              checked={formData?.useSSL}
              onChange={(e) => handleInputChange('useSSL', e?.target?.checked)}
            />

            <div className="flex space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={handleTestConnection}
                loading={isConnecting && connectionStatus !== 'connected'}
                iconName="Zap"
                iconPosition="left"
                className="flex-1"
              >
                Test Connection
              </Button>
              <Button
                onClick={handleAdvancedConnect}
                loading={isConnecting}
                iconName="Database"
                iconPosition="left"
                className="flex-1"
              >
                Connect & Proceed
              </Button>
            </div>

            {connectionStatus === 'tested' && (
              <div className="flex items-center space-x-2 p-3 bg-success/10 border border-success/20 rounded-lg">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm text-success font-medium">Connection test successful</span>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Security Notice */}
      <div className="p-4 border-t border-border bg-muted/50">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={14} className="text-success" />
          <span className="text-xs text-muted-foreground">
            All connections are encrypted and secure. Your credentials are never stored.
          </span>
        </div>
      </div>
    </div>
  );
};

export default DatabaseConnection;