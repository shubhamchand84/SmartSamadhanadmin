import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Database,
  Globe,
  Users,
  Save,
  RefreshCw
} from "lucide-react";

export const Settings = () => {
  const [notifications, setNotifications] = useState({
    urgent: true,
    daily: true,
    weekly: false,
    email: true,
    sms: false
  });

  const [systemSettings, setSystemSettings] = useState({
    autoAssign: true,
    emailAlerts: true,
    backupEnabled: true,
    maintenanceMode: false
  });

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-primary">System Settings</h1>
          <p className="text-muted-foreground">Configure system preferences and administrative settings</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reset to Default
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Profile Settings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5 text-accent" />
              <span>Administrator Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Admin User" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue="admin@smartsamadhaan.gov" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="department">Department</Label>
                <Select defaultValue="admin">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">System Administration</SelectItem>
                    <SelectItem value="road">Road & Infrastructure</SelectItem>
                    <SelectItem value="waste">Waste Management</SelectItem>
                    <SelectItem value="lighting">Street Lighting</SelectItem>
                    <SelectItem value="water">Water Supply</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="role">Access Level</Label>
                <Select defaultValue="super_admin">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="super_admin">Super Administrator</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="manager">Department Manager</SelectItem>
                    <SelectItem value="operator">System Operator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-accent" />
              <span>Quick Actions</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Manage Users
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Database className="h-4 w-4 mr-2" />
              Backup System
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Globe className="h-4 w-4 mr-2" />
              System Status
            </Button>
            <Button variant="outline" className="w-full justify-start" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Alert Settings
            </Button>
          </CardContent>
        </Card>

        {/* Notification Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-accent" />
              <span>Notification Preferences</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="urgent-notify" className="text-sm font-medium">
                  Urgent Issue Alerts
                </Label>
                <p className="text-xs text-muted-foreground">
                  Immediate notifications for critical issues
                </p>
              </div>
              <Switch 
                id="urgent-notify"
                checked={notifications.urgent}
                onCheckedChange={(checked) => setNotifications(prev => ({...prev, urgent: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="daily-digest" className="text-sm font-medium">
                  Daily Digest
                </Label>
                <p className="text-xs text-muted-foreground">
                  Summary of daily activities
                </p>
              </div>
              <Switch 
                id="daily-digest"
                checked={notifications.daily}
                onCheckedChange={(checked) => setNotifications(prev => ({...prev, daily: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="weekly-report" className="text-sm font-medium">
                  Weekly Reports
                </Label>
                <p className="text-xs text-muted-foreground">
                  Comprehensive weekly analysis
                </p>
              </div>
              <Switch 
                id="weekly-report"
                checked={notifications.weekly}
                onCheckedChange={(checked) => setNotifications(prev => ({...prev, weekly: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="email-notify" className="text-sm font-medium">
                  Email Notifications
                </Label>
                <p className="text-xs text-muted-foreground">
                  Receive alerts via email
                </p>
              </div>
              <Switch 
                id="email-notify"
                checked={notifications.email}
                onCheckedChange={(checked) => setNotifications(prev => ({...prev, email: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="sms-notify" className="text-sm font-medium">
                  SMS Notifications
                </Label>
                <p className="text-xs text-muted-foreground">
                  Critical alerts via SMS
                </p>
              </div>
              <Switch 
                id="sms-notify"
                checked={notifications.sms}
                onCheckedChange={(checked) => setNotifications(prev => ({...prev, sms: checked}))}
              />
            </div>
          </CardContent>
        </Card>

        {/* System Configuration */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5 text-accent" />
              <span>System Configuration</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">General Settings</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Auto-assign Issues</Label>
                    <p className="text-xs text-muted-foreground">
                      Automatically assign new issues to departments
                    </p>
                  </div>
                  <Switch 
                    checked={systemSettings.autoAssign}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, autoAssign: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Email Alerts</Label>
                    <p className="text-xs text-muted-foreground">
                      Send email alerts to department heads
                    </p>
                  </div>
                  <Switch 
                    checked={systemSettings.emailAlerts}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, emailAlerts: checked}))}
                  />
                </div>

                <div>
                  <Label htmlFor="priority-threshold">Priority Threshold (hours)</Label>
                  <Input id="priority-threshold" type="number" defaultValue="24" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Auto-escalate issues after specified hours
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">System Maintenance</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Automatic Backup</Label>
                    <p className="text-xs text-muted-foreground">
                      Daily system backup at 2:00 AM
                    </p>
                  </div>
                  <Switch 
                    checked={systemSettings.backupEnabled}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, backupEnabled: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Maintenance Mode</Label>
                    <p className="text-xs text-muted-foreground">
                      Enable system maintenance mode
                    </p>
                  </div>
                  <Switch 
                    checked={systemSettings.maintenanceMode}
                    onCheckedChange={(checked) => setSystemSettings(prev => ({...prev, maintenanceMode: checked}))}
                  />
                </div>

                <div>
                  <Label htmlFor="backup-retention">Backup Retention (days)</Label>
                  <Input id="backup-retention" type="number" defaultValue="30" />
                  <p className="text-xs text-muted-foreground mt-1">
                    Number of days to keep backup files
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold text-foreground mb-4">Department Assignment Rules</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="road-keywords">Road Issues Keywords</Label>
                  <Input id="road-keywords" defaultValue="pothole, road, street, pavement" />
                </div>
                <div>
                  <Label htmlFor="waste-keywords">Waste Management Keywords</Label>
                  <Input id="waste-keywords" defaultValue="garbage, trash, waste, bin" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Database className="h-5 w-5 text-accent" />
            <span>System Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <div className="w-3 h-3 rounded-full bg-success mr-2"></div>
                <Badge variant="success">Online</Badge>
              </div>
              <h4 className="font-semibold">Database</h4>
              <p className="text-sm text-muted-foreground">Last backup: 2 hours ago</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <div className="w-3 h-3 rounded-full bg-success mr-2"></div>
                <Badge variant="success">Active</Badge>
              </div>
              <h4 className="font-semibold">API Services</h4>
              <p className="text-sm text-muted-foreground">Response time: 124ms</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <div className="w-3 h-3 rounded-full bg-warning mr-2"></div>
                <Badge variant="warning">Scheduled</Badge>
              </div>
              <h4 className="font-semibold">Maintenance</h4>
              <p className="text-sm text-muted-foreground">Next: Sunday 2:00 AM</p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <div className="flex items-center justify-center mb-2">
                <div className="w-3 h-3 rounded-full bg-success mr-2"></div>
                <Badge variant="success">Healthy</Badge>
              </div>
              <h4 className="font-semibold">Storage</h4>
              <p className="text-sm text-muted-foreground">Used: 67% of 2TB</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;