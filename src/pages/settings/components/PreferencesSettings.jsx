import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSettings = () => {
  const [preferences, setPreferences] = useState({
    darkMode: false,
    defaultChartType: 'bar',
    autoSaveQueries: true,
    dashboardLayout: 'grid',
    proMode: false,
    notifications: {
      email: true,
      desktop: false,
      queryComplete: true,
      reportReady: true
    },
    language: 'en',
    dateFormat: 'MM/DD/YYYY',
    numberFormat: 'US',
    timezone: 'America/New_York'
  });

  const chartTypeOptions = [
    { value: 'auto', label: 'Auto-select (Recommended)' },
    { value: 'bar', label: 'Bar Chart' },
    { value: 'line', label: 'Line Chart' },
    { value: 'pie', label: 'Pie Chart' },
    { value: 'scatter', label: 'Scatter Plot' },
    { value: 'area', label: 'Area Chart' },
    { value: 'table', label: 'Data Table' }
  ];

  const layoutOptions = [
    { value: 'grid', label: 'Grid Layout' },
    { value: 'list', label: 'List Layout' },
    { value: 'compact', label: 'Compact View' }
  ];

  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
    { value: 'de', label: 'German' }
  ];

  const dateFormatOptions = [
    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (EU)' },
    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' }
  ];

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleNotificationChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      notifications: {
        ...prev?.notifications,
        [key]: value
      }
    }));
  };

  const handleSavePreferences = () => {
    // Mock save functionality
    console.log('Saving preferences:', preferences);
  };

  const handleResetDefaults = () => {
    setPreferences({
      darkMode: false,
      defaultChartType: 'auto',
      autoSaveQueries: true,
      dashboardLayout: 'grid',
      proMode: false,
      notifications: {
        email: true,
        desktop: false,
        queryComplete: true,
        reportReady: true
      },
      language: 'en',
      dateFormat: 'MM/DD/YYYY',
      numberFormat: 'US',
      timezone: 'America/New_York'
    });
  };

  return (
    <div className="space-y-8">
      {/* Display & Theme */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Display & Theme</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Switch to dark theme for better viewing in low light</p>
            </div>
            <Checkbox
              checked={preferences?.darkMode}
              onChange={(e) => handlePreferenceChange('darkMode', e?.target?.checked)}
            />
          </div>

          <Select
            label="Default Chart Type"
            description="Choose the default visualization for your queries"
            options={chartTypeOptions}
            value={preferences?.defaultChartType}
            onChange={(value) => handlePreferenceChange('defaultChartType', value)}
          />

          <Select
            label="Dashboard Layout"
            description="Select your preferred dashboard arrangement"
            options={layoutOptions}
            value={preferences?.dashboardLayout}
            onChange={(value) => handlePreferenceChange('dashboardLayout', value)}
          />
        </div>
      </div>
      {/* Query & Analysis */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Query & Analysis</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Auto-save Queries</p>
              <p className="text-xs text-muted-foreground">Automatically save your queries for future reference</p>
            </div>
            <Checkbox
              checked={preferences?.autoSaveQueries}
              onChange={(e) => handlePreferenceChange('autoSaveQueries', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-accent/10 rounded-lg border border-accent/20">
            <div className="flex items-center space-x-3">
              <Icon name="Crown" size={20} className="text-accent" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Pro Dashboard Mode</p>
                <p className="text-xs text-muted-foreground">Advanced analytics with real-time processing</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded">PRO</span>
              <Checkbox
                checked={preferences?.proMode}
                onChange={(e) => handlePreferenceChange('proMode', e?.target?.checked)}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Notifications */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Email Notifications</p>
              <p className="text-xs text-muted-foreground">Receive updates via email</p>
            </div>
            <Checkbox
              checked={preferences?.notifications?.email}
              onChange={(e) => handleNotificationChange('email', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Desktop Notifications</p>
              <p className="text-xs text-muted-foreground">Show browser notifications</p>
            </div>
            <Checkbox
              checked={preferences?.notifications?.desktop}
              onChange={(e) => handleNotificationChange('desktop', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Query Completion</p>
              <p className="text-xs text-muted-foreground">Notify when queries finish processing</p>
            </div>
            <Checkbox
              checked={preferences?.notifications?.queryComplete}
              onChange={(e) => handleNotificationChange('queryComplete', e?.target?.checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-card-foreground">Report Ready</p>
              <p className="text-xs text-muted-foreground">Notify when reports are generated</p>
            </div>
            <Checkbox
              checked={preferences?.notifications?.reportReady}
              onChange={(e) => handleNotificationChange('reportReady', e?.target?.checked)}
            />
          </div>
        </div>
      </div>
      {/* Localization */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Localization</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Language"
            options={languageOptions}
            value={preferences?.language}
            onChange={(value) => handlePreferenceChange('language', value)}
          />

          <Select
            label="Date Format"
            options={dateFormatOptions}
            value={preferences?.dateFormat}
            onChange={(value) => handlePreferenceChange('dateFormat', value)}
          />

          <Select
            label="Timezone"
            options={timezoneOptions}
            value={preferences?.timezone}
            onChange={(value) => handlePreferenceChange('timezone', value)}
            className="md:col-span-2"
          />
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 sm:space-x-3">
        <Button
          variant="outline"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={handleResetDefaults}
        >
          Reset to Defaults
        </Button>
        <Button
          iconName="Save"
          iconPosition="left"
          onClick={handleSavePreferences}
        >
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default PreferencesSettings;