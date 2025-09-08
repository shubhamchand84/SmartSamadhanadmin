import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Download, 
  Eye,
  MapPin,
  Calendar,
  Building,
  MessageCircle,
  Zap
} from "lucide-react";

export const Issues = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  // Mock data for issues
  const issues = [
    {
      id: "ISS-2024-0234",
      title: "Multiple potholes on Main Street affecting traffic flow",
      description: "Large potholes have developed on Main Street near the shopping complex, causing traffic delays and potential vehicle damage.",
      department: "Road & Infrastructure",
      priority: "urgent",
      status: "pending", 
      location: "Main Street, Sector 15",
      reportedAt: "2024-01-15T10:30:00Z",
      assignedTo: "Engineering Team A",
      estimatedResolution: "2024-01-17"
    },
    {
      id: "ISS-2024-0233",
      title: "Street light not working in residential area", 
      description: "Multiple street lights are non-functional in Green Park Colony, creating safety concerns for residents during evening hours.",
      department: "Street Lighting",
      priority: "medium",
      status: "resolved",
      location: "Green Park Colony",
      reportedAt: "2024-01-14T15:45:00Z",
      assignedTo: "Electrical Team B",
      resolvedAt: "2024-01-15T09:20:00Z"
    },
    {
      id: "ISS-2024-0232",
      title: "Garbage not collected for 3 days",
      description: "Waste accumulation in Commercial Complex Area due to missed garbage collection schedule, leading to hygiene concerns.",
      department: "Waste Management",
      priority: "high", 
      status: "in-progress",
      location: "Commercial Complex Area",
      reportedAt: "2024-01-13T08:15:00Z",
      assignedTo: "Sanitation Team C",
      estimatedResolution: "2024-01-16"
    },
    {
      id: "ISS-2024-0231",
      title: "Water leakage on Park Road",
      description: "Major water pipe burst causing flooding on Park Road and disrupting traffic movement.",
      department: "Water Supply",
      priority: "urgent",
      status: "resolved",
      location: "Park Road, Sector 22",
      reportedAt: "2024-01-12T14:20:00Z", 
      assignedTo: "Water Works Team",
      resolvedAt: "2024-01-13T11:30:00Z"
    },
    {
      id: "ISS-2024-0230",
      title: "Traffic signal malfunction at central intersection",
      description: "Traffic lights not functioning properly at the main intersection, causing traffic congestion during peak hours.",
      department: "Traffic Management",
      priority: "high",
      status: "pending",
      location: "Central Intersection, Market Road", 
      reportedAt: "2024-01-11T16:45:00Z",
      assignedTo: "Traffic Control Team",
      estimatedResolution: "2024-01-16"
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent":
        return <Badge variant="urgent">⚡ URGENT</Badge>;
      case "high":
        return <Badge variant="destructive">🔥 HIGH</Badge>;
      case "medium":
        return <Badge variant="warning">⚠️ MEDIUM</Badge>;
      default:
        return <Badge variant="secondary">📋 LOW</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "resolved":
        return <Badge variant="success">✅ RESOLVED</Badge>;
      case "pending":
        return <Badge variant="pending">⏳ PENDING</Badge>;
      case "in-progress":
        return <Badge variant="warning">🔄 IN PROGRESS</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || issue.status === statusFilter;
    const matchesDepartment = departmentFilter === "all" || issue.department === departmentFilter;
    
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-3xl font-bold text-primary">All Issues</h1>
            <p className="text-muted-foreground">Complete civic issue management and tracking</p>
          </div>
          <Badge variant="outline" className="border-dashed border-2 bg-yellow-50 text-yellow-800">
            🚧 HACKATHON PROTOTYPE
          </Badge>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filter
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Road & Infrastructure">Road & Infrastructure</SelectItem>
                <SelectItem value="Street Lighting">Street Lighting</SelectItem>
                <SelectItem value="Waste Management">Waste Management</SelectItem>
                <SelectItem value="Water Supply">Water Supply</SelectItem>
                <SelectItem value="Traffic Management">Traffic Management</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-sm text-muted-foreground flex items-center">
              Showing {filteredIssues.length} of {issues.length} issues
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues List */}
      <div className="space-y-4">
        {filteredIssues.map((issue) => (
          <Card key={issue.id} className="prototype-card border-dashed border-2 hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer animate-slide-up">
            <Link to={`/issues/${issue.id}`}>
              <CardContent className="pt-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                  {/* Issue Details */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3 flex-wrap">
                      <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                        {issue.id}
                      </span>
                      {getPriorityBadge(issue.priority)}
                      {getStatusBadge(issue.status)}
                      <Badge variant="outline" className="prototype-dept-tag">
                        {issue.department}
                      </Badge>
                    </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">{issue.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{issue.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 text-accent" />
                      <span>{issue.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Building className="h-4 w-4 text-accent" />
                      <span>{issue.department}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-muted-foreground">
                      <Calendar className="h-4 w-4 text-accent" />
                      <span>Reported: {formatDate(issue.reportedAt)}</span>
                    </div>
                    {issue.estimatedResolution && (
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Calendar className="h-4 w-4 text-success" />
                        <span>Est. Resolution: {new Date(issue.estimatedResolution).toLocaleDateString('en-IN')}</span>
                      </div>
                    )}
                    {issue.resolvedAt && (
                      <div className="flex items-center space-x-2 text-success">
                        <Calendar className="h-4 w-4" />
                        <span>Resolved: {formatDate(issue.resolvedAt)}</span>
                      </div>
                    )}
                  </div>
                  
                  {issue.assignedTo && (
                    <div className="mt-3 p-3 bg-accent-light/20 rounded-lg">
                      <span className="text-sm text-muted-foreground">Assigned to: </span>
                      <span className="text-sm font-medium text-foreground">{issue.assignedTo}</span>
                    </div>
                  )}
                </div>

                  {/* Actions */}
                  <div className="flex flex-row lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none prototype-btn">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <MapPin className="h-4 w-4 mr-2" />
                      Map
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>

      {filteredIssues.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No issues found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Issues;