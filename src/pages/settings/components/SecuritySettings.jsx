import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [showQRCode, setShowQRCode] = useState(false);

  const activeSessions = [
    {
      id: 1,
      device: "Chrome on Windows",
      location: "New York, NY",
      ipAddress: "192.168.1.100",
      lastActive: "2 minutes ago",
      current: true
    },
    {
      id: 2,
      device: "Safari on iPhone",
      location: "New York, NY",
      ipAddress: "192.168.1.101",
      lastActive: "1 hour ago",
      current: false
    },
    {
      id: 3,
      device: "Firefox on MacBook",
      location: "Boston, MA",
      ipAddress: "10.0.0.50",
      lastActive: "3 days ago",
      current: false
    }
  ];

  const securityEvents = [
    {
      id: 1,
      type: "login",
      description: "Successful login from Chrome on Windows",
      timestamp: "2024-12-09 12:35:00",
      status: "success"
    },
    {
      id: 2,
      type: "password_change",
      description: "Password changed successfully",
      timestamp: "2024-12-08 14:22:00",
      status: "success"
    },
    {
      id: 3,
      type: "failed_login",
      description: "Failed login attempt from unknown device",
      timestamp: "2024-12-07 09:15:00",
      status: "warning"
    }
  ];

  const handleTerminateSession = (sessionId) => {
    // Mock session termination
    console.log('Terminating session:', sessionId);
  };

  const handleEnable2FA = () => {
    setShowQRCode(true);
  };

  const handleConfirm2FA = () => {
    setTwoFactorEnabled(true);
    setShowQRCode(false);
  };

  const handleDisable2FA = () => {
    setTwoFactorEnabled(false);
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'login':
        return 'LogIn';
      case 'password_change':
        return 'Key';
      case 'failed_login':
        return 'AlertTriangle';
      default:
        return 'Info';
    }
  };

  const getEventColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-8">
      {/* Two-Factor Authentication */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Two-Factor Authentication</h3>
        
        {!twoFactorEnabled ? (
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <Icon name="Shield" size={20} className="text-warning mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-card-foreground">Enhance Your Security</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Two-factor authentication adds an extra layer of security to your account by requiring a second form of verification.
                </p>
              </div>
            </div>
            
            {!showQRCode ? (
              <Button
                iconName="Shield"
                iconPosition="left"
                onClick={handleEnable2FA}
              >
                Enable Two-Factor Authentication
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-col items-center space-y-4 p-6 bg-muted rounded-lg">
                  <div className="w-48 h-48 bg-white border-2 border-border rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Icon name="QrCode" size={64} className="text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">QR Code for 2FA Setup</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-card-foreground">Scan with your authenticator app</p>
                    <p className="text-xs text-muted-foreground">Google Authenticator, Authy, or similar</p>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={() => setShowQRCode(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleConfirm2FA}>
                    I've Added the Account
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-success/10 border border-success/20 rounded-lg">
              <Icon name="CheckCircle" size={20} className="text-success" />
              <div className="flex-1">
                <p className="text-sm font-medium text-card-foreground">Two-Factor Authentication Enabled</p>
                <p className="text-xs text-muted-foreground">Your account is protected with 2FA</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDisable2FA}
              >
                Disable
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Active Sessions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Active Sessions</h3>
        <div className="space-y-4">
          {activeSessions?.map((session) => (
            <div key={session?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="p-2 bg-muted rounded-lg">
                  <Icon name="Monitor" size={20} className="text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-card-foreground">{session?.device}</p>
                    {session?.current && (
                      <span className="text-xs bg-success/10 text-success px-2 py-1 rounded">Current</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{session?.location} • {session?.ipAddress}</p>
                  <p className="text-xs text-muted-foreground">Last active: {session?.lastActive}</p>
                </div>
              </div>
              {!session?.current && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleTerminateSession(session?.id)}
                >
                  Terminate
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Data Privacy Controls */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Data Privacy & Encryption</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <Icon name="Lock" size={20} className="text-success" />
                <p className="text-sm font-medium text-card-foreground">Data Encryption</p>
              </div>
              <p className="text-xs text-muted-foreground">All data is encrypted using AES-256</p>
            </div>
            
            <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
              <div className="flex items-center space-x-3 mb-2">
                <Icon name="Shield" size={20} className="text-success" />
                <p className="text-sm font-medium text-card-foreground">TLS Connection</p>
              </div>
              <p className="text-xs text-muted-foreground">Secure TLS 1.3 encryption active</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-card-foreground">Data Retention</p>
                <p className="text-xs text-muted-foreground">Automatically delete old query results</p>
              </div>
              <Checkbox checked onChange={() => {}} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-card-foreground">Analytics Tracking</p>
                <p className="text-xs text-muted-foreground">Allow usage analytics for service improvement</p>
              </div>
              <Checkbox onChange={() => {}} />
            </div>
          </div>
        </div>
      </div>
      {/* Security Events */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Recent Security Events</h3>
        <div className="space-y-3">
          {securityEvents?.map((event) => (
            <div key={event?.id} className="flex items-center space-x-4 p-3 border border-border rounded-lg">
              <Icon 
                name={getEventIcon(event?.type)} 
                size={16} 
                className={getEventColor(event?.status)} 
              />
              <div className="flex-1">
                <p className="text-sm text-card-foreground">{event?.description}</p>
                <p className="text-xs text-muted-foreground">{event?.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
        
        <Button variant="outline" className="w-full mt-4">
          View All Security Events
        </Button>
      </div>
    </div>
  );
};

export default SecuritySettings;