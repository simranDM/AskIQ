import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConnectionsSettings = () => {
  const [connections, setConnections] = useState([
    {
      id: 1,
      name: "Production Database",
      type: "PostgreSQL",
      host: "prod-db.askiq.com",
      port: "5432",
      database: "financial_data",
      username: "prod_user",
      status: "connected",
      lastUsed: "2 hours ago",
      isDefault: true
    },
    {
      id: 2,
      name: "Analytics Warehouse",
      type: "Snowflake",
      host: "analytics.snowflakecomputing.com",
      port: "443",
      database: "analytics_db",
      username: "analyst",
      status: "disconnected",
      lastUsed: "1 day ago",
      isDefault: false
    },
    {
      id: 3,
      name: "Development Environment",
      type: "MySQL",
      host: "dev-mysql.askiq.com",
      port: "3306",
      database: "dev_financial",
      username: "dev_user",
      status: "connected",
      lastUsed: "5 minutes ago",
      isDefault: false
    }
  ]);

  const [showAddConnection, setShowAddConnection] = useState(false);
  const [editingConnection, setEditingConnection] = useState(null);
  const [newConnection, setNewConnection] = useState({
    name: "",
    type: "PostgreSQL",
    host: "",
    port: "",
    database: "",
    username: "",
    password: "",
    useSSL: true
  });

  const databaseTypes = [
    { value: "PostgreSQL", label: "PostgreSQL" },
    { value: "MySQL", label: "MySQL" },
    { value: "Snowflake", label: "Snowflake" },
    { value: "SQL Server", label: "SQL Server" },
    { value: "Oracle", label: "Oracle" },
    { value: "BigQuery", label: "Google BigQuery" }
  ];

  const handleConnectionChange = (field, value) => {
    setNewConnection(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTestConnection = () => {
    // Mock connection test
    console.log('Testing connection:', newConnection);
    // Show success/error message
  };

  const handleSaveConnection = () => {
    if (editingConnection) {
      // Update existing connection
      setConnections(prev => prev?.map(conn => 
        conn?.id === editingConnection?.id 
          ? { ...conn, ...newConnection, id: editingConnection?.id }
          : conn
      ));
      setEditingConnection(null);
    } else {
      // Add new connection
      const newConn = {
        ...newConnection,
        id: Date.now(),
        status: 'disconnected',
        lastUsed: 'Never',
        isDefault: false
      };
      setConnections(prev => [...prev, newConn]);
    }
    
    setNewConnection({
      name: "",
      type: "PostgreSQL",
      host: "",
      port: "",
      database: "",
      username: "",
      password: "",
      useSSL: true
    });
    setShowAddConnection(false);
  };

  const handleEditConnection = (connection) => {
    setNewConnection({
      name: connection?.name,
      type: connection?.type,
      host: connection?.host,
      port: connection?.port,
      database: connection?.database,
      username: connection?.username,
      password: "••••••••",
      useSSL: true
    });
    setEditingConnection(connection);
    setShowAddConnection(true);
  };

  const handleDeleteConnection = (connectionId) => {
    setConnections(prev => prev?.filter(conn => conn?.id !== connectionId));
  };

  const handleSetDefault = (connectionId) => {
    setConnections(prev => prev?.map(conn => ({
      ...conn,
      isDefault: conn?.id === connectionId
    })));
  };

  const handleConnectDisconnect = (connectionId) => {
    setConnections(prev => prev?.map(conn => 
      conn?.id === connectionId 
        ? { 
            ...conn, 
            status: conn?.status === 'connected' ? 'disconnected' : 'connected',
            lastUsed: conn?.status === 'disconnected' ? 'Just now' : conn?.lastUsed
          }
        : conn
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success';
      case 'disconnected':
        return 'text-muted-foreground';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return 'CheckCircle';
      case 'disconnected':
        return 'Circle';
      case 'error':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="space-y-8">
      {/* Saved Connections */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-card-foreground">Saved Database Connections</h3>
          <Button
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowAddConnection(true)}
          >
            Add Connection
          </Button>
        </div>

        <div className="space-y-4">
          {connections?.map((connection) => (
            <div key={connection?.id} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getStatusIcon(connection?.status)} 
                    size={16} 
                    className={getStatusColor(connection?.status)} 
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-card-foreground">{connection?.name}</h4>
                      {connection?.isDefault && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Default</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {connection?.type} • {connection?.host}:{connection?.port}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleConnectDisconnect(connection?.id)}
                  >
                    {connection?.status === 'connected' ? 'Disconnect' : 'Connect'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Edit"
                    onClick={() => handleEditConnection(connection)}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Trash2"
                    onClick={() => handleDeleteConnection(connection?.id)}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <p className="text-muted-foreground">Database</p>
                  <p className="font-medium text-card-foreground">{connection?.database}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Username</p>
                  <p className="font-medium text-card-foreground">{connection?.username}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className={`font-medium capitalize ${getStatusColor(connection?.status)}`}>
                    {connection?.status}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Last Used</p>
                  <p className="font-medium text-card-foreground">{connection?.lastUsed}</p>
                </div>
              </div>
              
              {!connection?.isDefault && connection?.status === 'connected' && (
                <div className="mt-3 pt-3 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSetDefault(connection?.id)}
                  >
                    Set as Default
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Add/Edit Connection Form */}
      {showAddConnection && (
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-card-foreground">
              {editingConnection ? 'Edit Connection' : 'Add New Connection'}
            </h3>
            <Button
              variant="ghost"
              iconName="X"
              onClick={() => {
                setShowAddConnection(false);
                setEditingConnection(null);
                setNewConnection({
                  name: "",
                  type: "PostgreSQL",
                  host: "",
                  port: "",
                  database: "",
                  username: "",
                  password: "",
                  useSSL: true
                });
              }}
            />
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Connection Name"
                type="text"
                value={newConnection?.name}
                onChange={(e) => handleConnectionChange('name', e?.target?.value)}
                placeholder="e.g., Production Database"
                required
              />
              
              <Select
                label="Database Type"
                options={databaseTypes}
                value={newConnection?.type}
                onChange={(value) => handleConnectionChange('type', value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Host/Server"
                type="text"
                value={newConnection?.host}
                onChange={(e) => handleConnectionChange('host', e?.target?.value)}
                placeholder="localhost or server.domain.com"
                required
                className="md:col-span-2"
              />
              
              <Input
                label="Port"
                type="number"
                value={newConnection?.port}
                onChange={(e) => handleConnectionChange('port', e?.target?.value)}
                placeholder="5432"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Database Name"
                type="text"
                value={newConnection?.database}
                onChange={(e) => handleConnectionChange('database', e?.target?.value)}
                placeholder="database_name"
                required
              />
              
              <Input
                label="Username"
                type="text"
                value={newConnection?.username}
                onChange={(e) => handleConnectionChange('username', e?.target?.value)}
                placeholder="username"
                required
              />
            </div>

            <Input
              label="Password"
              type="password"
              value={newConnection?.password}
              onChange={(e) => handleConnectionChange('password', e?.target?.value)}
              placeholder="Enter password"
              required
            />

            <div className="flex items-center space-x-4">
              <Checkbox
                label="Use SSL/TLS encryption"
                checked={newConnection?.useSSL}
                onChange={(e) => handleConnectionChange('useSSL', e?.target?.checked)}
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <Button
                variant="outline"
                onClick={handleTestConnection}
              >
                Test Connection
              </Button>
              <Button
                onClick={handleSaveConnection}
                disabled={!newConnection?.name || !newConnection?.host || !newConnection?.database}
              >
                {editingConnection ? 'Update Connection' : 'Save Connection'}
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Connection Security */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Connection Security</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-success/10 border border-success/20 rounded-lg">
            <Icon name="Shield" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Encrypted Storage</p>
              <p className="text-xs text-muted-foreground">All connection credentials are encrypted at rest using AES-256</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-4 bg-success/10 border border-success/20 rounded-lg">
            <Icon name="Lock" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Secure Transmission</p>
              <p className="text-xs text-muted-foreground">All database connections use TLS encryption by default</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionsSettings;