import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Users, 
  TrendingUp, 
  MapPin,
  FileText,
  Construction,
  Trash2,
  Lightbulb,
  Car,
  Droplets,
  Building
} from "lucide-react";

export const Dashboard = () => {
  // Mock data for statistics
  const stats = [
    { 
      title: "Total Issues", 
      value: "2,847", 
      change: "+12%", 
      icon: FileText,
      color: "text-primary" 
    },
    { 
      title: "Resolved This Month", 
      value: "1,234", 
      change: "+18%", 
      icon: CheckCircle,
      color: "text-success" 
    },
    { 
      title: "Pending Issues", 
      value: "456", 
      change: "-8%", 
      icon: Clock,
      color: "text-warning" 
    },
    { 
      title: "Urgent Cases", 
      value: "12", 
      change: "-25%", 
      icon: AlertTriangle,
      color: "text-urgent" 
    },
  ];

  const departments = [
    { 
      name: "Road & Infrastructure", 
      icon: Construction, 
      pending: 87, 
      resolved: 234, 
      urgent: 3 
    },
    { 
      name: "Waste Management", 
      icon: Trash2, 
      pending: 45, 
      resolved: 189, 
      urgent: 2 
    },
    { 
      name: "Street Lighting", 
      icon: Lightbulb, 
      pending: 23, 
      resolved: 156, 
      urgent: 1 
    },
    { 
      name: "Traffic Management", 
      icon: Car, 
      pending: 67, 
      resolved: 98, 
      urgent: 4 
    },
    { 
      name: "Water Supply", 
      icon: Droplets, 
      pending: 34, 
      resolved: 78, 
      urgent: 2 
    },
    { 
      name: "Public Buildings", 
      icon: Building, 
      pending: 12, 
      resolved: 45, 
      urgent: 0 
    },
  ];

  const recentIssues = [
    {
      id: "ISS-2024-0234",
      title: "Multiple potholes on Main Street affecting traffic flow",
      department: "Road & Infrastructure",
      priority: "urgent",
      location: "Main Street, Sector 15",
      reportedAt: "2 hours ago",
      status: "pending"
    },
    {
      id: "ISS-2024-0233", 
      title: "Street light not working in residential area",
      department: "Street Lighting",
      priority: "medium",
      location: "Green Park Colony",
      reportedAt: "4 hours ago",
      status: "resolved"
    },
    {
      id: "ISS-2024-0232",
      title: "Garbage not collected for 3 days",
      department: "Waste Management", 
      priority: "high",
      location: "Commercial Complex Area",
      reportedAt: "6 hours ago",
      status: "pending"
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge variant="urgent">Urgent</Badge>;
      case "high":
        return <Badge variant="destructive">High</Badge>;
      case "medium":
        return <Badge variant="warning">Medium</Badge>;
      default:
        return <Badge variant="secondary">Low</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "resolved":
        return <Badge variant="success">Resolved</Badge>;
      case "pending":
        return <Badge variant="pending">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-primary">Dashboard Overview</h1>
          <p className="text-muted-foreground">Real-time civic issue management and resolution tracking</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <MapPin className="h-4 w-4 mr-2" />
            View Map
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <TrendingUp className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-l-4 border-l-accent hover:shadow-lg transition-shadow animate-slide-up">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline space-x-2">
                  <span className="text-2xl font-bold text-primary">{stat.value}</span>
                  <span className={`text-sm font-medium ${
                    stat.change.startsWith('+') ? 'text-success' : 'text-destructive'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Department Overview */}
      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-accent" />
            <span>Department-wise Issue Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <div 
                  key={dept.name} 
                  className="p-4 border rounded-lg hover:bg-accent-light/20 transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-semibold text-sm">{dept.name}</h3>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Pending:</span>
                      <span className="font-medium text-warning">{dept.pending}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Resolved:</span>
                      <span className="font-medium text-success">{dept.resolved}</span>
                    </div>
                    {dept.urgent > 0 && (
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Urgent:</span>
                        <Badge variant="urgent" className="h-4 text-xs px-2">
                          {dept.urgent}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Issues */}
      <Card className="animate-slide-up">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-accent" />
              <span>Recent Issues</span>
            </CardTitle>
            <Button variant="outline" size="sm">
              View All Issues
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentIssues.map((issue) => (
              <div 
                key={issue.id} 
                className="p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                        {issue.id}
                      </span>
                      {getPriorityBadge(issue.priority)}
                      {getStatusBadge(issue.status)}
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{issue.title}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-sm text-muted-foreground">
                      <span>📍 {issue.location}</span>
                      <span>🏢 {issue.department}</span>
                      <span>⏰ {issue.reportedAt}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;