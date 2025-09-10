import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const AccountSettings = () => {
  const [profileData, setProfileData] = useState({
    fullName: "John Doe",
    email: "john.doe@askiq.com",
    role: "Senior Financial Analyst",
    department: "Risk Management",
    phone: "+1 (555) 123-4567",
    timezone: "America/New_York"
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [profileImage, setProfileImage] = useState("https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face");

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveProfile = () => {
    // Mock save functionality
    setIsEditing(false);
    // Show success message
  };

  const handleChangePassword = () => {
    // Mock password change functionality
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setIsChangingPassword(false);
    // Show success message
  };

  const handleImageUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e?.target?.result);
      };
      reader?.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Information */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-card-foreground">Profile Information</h3>
          <Button
            variant={isEditing ? "outline" : "default"}
            iconName={isEditing ? "X" : "Edit"}
            iconPosition="left"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Profile Image */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-border">
                <Image
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {isEditing && (
                <label className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors">
                  <Icon name="Camera" size={16} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-card-foreground">{profileData?.fullName}</p>
              <p className="text-xs text-muted-foreground">{profileData?.role}</p>
            </div>
          </div>

          {/* Profile Form */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              value={profileData?.fullName}
              onChange={(e) => handleProfileChange('fullName', e?.target?.value)}
              disabled={!isEditing}
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={profileData?.email}
              onChange={(e) => handleProfileChange('email', e?.target?.value)}
              disabled={!isEditing}
              required
            />
            <Input
              label="Role"
              type="text"
              value={profileData?.role}
              onChange={(e) => handleProfileChange('role', e?.target?.value)}
              disabled={!isEditing}
            />
            <Input
              label="Department"
              type="text"
              value={profileData?.department}
              onChange={(e) => handleProfileChange('department', e?.target?.value)}
              disabled={!isEditing}
            />
            <Input
              label="Phone Number"
              type="tel"
              value={profileData?.phone}
              onChange={(e) => handleProfileChange('phone', e?.target?.value)}
              disabled={!isEditing}
            />
            <Input
              label="Timezone"
              type="text"
              value={profileData?.timezone}
              onChange={(e) => handleProfileChange('timezone', e?.target?.value)}
              disabled={!isEditing}
            />
          </div>
        </div>

        {isEditing && (
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-border">
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveProfile}>
              Save Changes
            </Button>
          </div>
        )}
      </div>
      {/* Password Change */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-card-foreground">Password & Security</h3>
            <p className="text-sm text-muted-foreground">Update your password to keep your account secure</p>
          </div>
          <Button
            variant={isChangingPassword ? "outline" : "default"}
            iconName={isChangingPassword ? "X" : "Key"}
            iconPosition="left"
            onClick={() => setIsChangingPassword(!isChangingPassword)}
          >
            {isChangingPassword ? "Cancel" : "Change Password"}
          </Button>
        </div>

        {isChangingPassword && (
          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={passwordData?.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
              placeholder="Enter your current password"
              required
            />
            <Input
              label="New Password"
              type="password"
              value={passwordData?.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
              placeholder="Enter your new password"
              description="Password must be at least 8 characters with uppercase, lowercase, and numbers"
              required
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwordData?.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
              placeholder="Confirm your new password"
              error={passwordData?.confirmPassword && passwordData?.newPassword !== passwordData?.confirmPassword ? "Passwords do not match" : ""}
              required
            />
            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setIsChangingPassword(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleChangePassword}
                disabled={!passwordData?.currentPassword || !passwordData?.newPassword || passwordData?.newPassword !== passwordData?.confirmPassword}
              >
                Update Password
              </Button>
            </div>
          </div>
        )}

        {!isChangingPassword && (
          <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
            <Icon name="Shield" size={20} className="text-success" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Password last changed</p>
              <p className="text-xs text-muted-foreground">December 15, 2024</p>
            </div>
          </div>
        )}
      </div>
      {/* Enterprise Authentication */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Enterprise Authentication</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Building" size={20} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Single Sign-On (SSO)</p>
                <p className="text-xs text-muted-foreground">Connected to corporate directory</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-xs font-medium text-success">Active</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="Users" size={20} className="text-primary" />
              <div>
                <p className="text-sm font-medium text-card-foreground">Active Directory</p>
                <p className="text-xs text-muted-foreground">Synchronized with AD groups</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-xs font-medium text-success">Synced</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;