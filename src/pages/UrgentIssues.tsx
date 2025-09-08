import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Phone,
  User,
  Calendar,
  Building,
  Zap
} from "lucide-react";

export const UrgentIssues = () => {
  // Mock data for urgent issues
  const urgentIssues = [
    {
      id: "ISS-2024-0234",
      title: "Multiple potholes on Main Street affecting traffic flow",
      description: "Large potholes have developed on Main Street near the shopping complex, causing severe traffic delays and multiple vehicle damage reports.",
      department: "Road & Infrastructure",
      priority: "critical",
      status: "pending",
      location: "Main Street, Sector 15",
      reportedAt: "2024-01-15T10:30:00Z",
      assignedTo: "Emergency Engineering Team A",
      escalatedAt: "2024-01-15T12:00:00Z",
      timeRemaining: "6 hours",
      contact: "+91-9876543210",
      affectedCitizens: 500,
      severity: "high"
    },
    {
      id: "ISS-2024-0231", 
      title: "Water leakage causing road flooding",
      description: "Major water pipe burst on Park Road causing severe flooding and complete traffic blockage. Emergency repair required immediately.",
      department: "Water Supply",
      priority: "critical",
      status: "in-progress",
      location: "Park Road, Sector 22", 
      reportedAt: "2024-01-15T08:15:00Z",
      assignedTo: "Emergency Water Works Team",
      escalatedAt: "2024-01-15T08:30:00Z",
      timeRemaining: "2 hours",
      contact: "+91-9876543211", 
      affectedCitizens: 1200,
      severity: "critical"
    },
    {
      id: "ISS-2024-0228",
      title: "Power outage in hospital district",
      description: "Complete power failure in the hospital district affecting emergency services and patient care. Backup generators running at 60% capacity.",
      department: "Power & Electricity",
      priority: "critical",
      status: "pending",
      location: "Hospital District, Central Area",
      reportedAt: "2024-01-15T14:20:00Z", 
      assignedTo: "Emergency Electrical Team",
      escalatedAt: "2024-01-15T14:25:00Z",
      timeRemaining: "1 hour",
      contact: "+91-9876543212",
      affectedCitizens: 800,
      severity: "critical"
    },
    {
      id: "ISS-2024-0225",
      title: "Traffic signal system failure at major intersection",
      description: "Complete traffic management system failure at the busiest intersection causing severe congestion and safety hazards.",
      department: "Traffic Management", 
      priority: "urgent",
      status: "pending",
      location: "Central Intersection, Market Road",
      reportedAt: "2024-01-15T16:45:00Z",
      assignedTo: "Emergency Traffic Control Team",
      escalatedAt: "2024-01-15T17:00:00Z", 
      timeRemaining: "4 hours",
      contact: "+91-9876543213",
      affectedCitizens: 2000,
      severity: "high"
    }
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="urgent" className="animate-pulse">Critical</Badge>;
      case "high":
        return <Badge variant="destructive">High Severity</Badge>;
      default:
        return <Badge variant="warning">Medium</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="pending">Pending Action</Badge>;
      case "in-progress":
        return <Badge variant="warning">In Progress</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeRemainingColor = (timeRemaining: string) => {
    const hours = parseInt(timeRemaining.split(' ')[0]);
    if (hours <= 1) return "text-urgent";
    if (hours <= 3) return "text-destructive"; 
    return "text-warning";
  };

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-urgent flex items-center space-x-2">
            <AlertTriangle className="h-8 w-8" />
            <span>Urgent Issues</span>
          </h1>
          <p className="text-muted-foreground">Critical civic issues requiring immediate attention and resolution</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="urgent" className="animate-pulse h-8 px-4 text-sm">
            {urgentIssues.length} Active Emergencies
          </Badge>
        </div>
      </div>

      {/* Alert Summary */}
      <Card className="border-l-4 border-l-urgent bg-urgent/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-urgent">
            <Zap className="h-5 w-5" />
            <span>Emergency Response Dashboard</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-urgent">{urgentIssues.filter(i => i.severity === 'critical').length}</div>
              <div className="text-sm text-muted-foreground">Critical Issues</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">{urgentIssues.filter(i => i.status === 'pending').length}</div>
              <div className="text-sm text-muted-foreground">Pending Action</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">{urgentIssues.reduce((sum, issue) => sum + issue.affectedCitizens, 0).toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Citizens Affected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {Math.min(...urgentIssues.map(i => parseInt(i.timeRemaining.split(' ')[0])))}h
              </div>
              <div className="text-sm text-muted-foreground">Shortest Deadline</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Urgent Issues List */}
      <div className="space-y-4">
        {urgentIssues.map((issue, index) => (
          <Card 
            key={issue.id} 
            className={`border-l-4 ${
              issue.severity === 'critical' 
                ? 'border-l-urgent bg-urgent/5 shadow-lg' 
                : 'border-l-destructive bg-destructive/5'
            } hover:shadow-xl transition-all animate-slide-up`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-start space-y-4 lg:space-y-0">
                {/* Issue Details */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                      {issue.id}
                    </span>
                    {getSeverityBadge(issue.severity)}
                    {getStatusBadge(issue.status)}
                    <div className={`flex items-center space-x-1 ${getTimeRemainingColor(issue.timeRemaining)}`}>
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">{issue.timeRemaining} remaining</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-2">{issue.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{issue.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{issue.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{issue.department}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{issue.affectedCitizens.toLocaleString()} citizens affected</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-accent" />
                      <span className="text-muted-foreground">{issue.contact}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
                    <div>
                      <span className="font-medium">Reported:</span> {formatDate(issue.reportedAt)}
                    </div>
                    <div>
                      <span className="font-medium">Escalated:</span> {formatDate(issue.escalatedAt)}
                    </div>
                  </div>
                  
                  <div className="mt-3 p-3 bg-accent-light/20 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-accent" />
                      <span className="text-sm font-medium text-foreground">Assigned to: {issue.assignedTo}</span>
                    </div>
                  </div>
                </div>

                {/* Emergency Actions */}
                <div className="lg:ml-6 flex flex-row lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 lg:min-w-[200px]">
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    className="flex-1 lg:flex-none animate-pulse"
                  >
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Emergency Action
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                    <MapPin className="h-4 w-4 mr-2" />
                    View Location
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Team
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {urgentIssues.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Urgent Issues</h3>
            <p className="text-muted-foreground">All civic issues are currently under normal priority levels.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UrgentIssues;