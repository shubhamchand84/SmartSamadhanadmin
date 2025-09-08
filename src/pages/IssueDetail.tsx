import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Building, 
  User, 
  Send,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageCircle
} from "lucide-react";

export const IssueDetail = () => {
  const { issueId } = useParams();
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "Priya Sharma",
      message: "This pothole issue is causing major problems for school children crossing the road.",
      timestamp: "2024-01-15T11:30:00Z",
      isUser: false
    },
    {
      id: 2,
      sender: "Admin",
      message: "Thank you for reporting this. We've assigned our road maintenance team to inspect the area.",
      timestamp: "2024-01-15T14:20:00Z",
      isUser: true
    },
    {
      id: 3,
      sender: "Priya Sharma", 
      message: "When can we expect the repair work to begin?",
      timestamp: "2024-01-15T16:45:00Z",
      isUser: false
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock issue data - in real app this would come from API
  const issue = {
    id: "ISS-2024-0234",
    title: "Multiple potholes on Main Street affecting traffic flow",
    description: "Large potholes have developed on Main Street near the shopping complex, causing traffic delays and potential vehicle damage. The issue is particularly dangerous during evening hours when visibility is low.",
    department: "Road & Infrastructure",
    priority: "urgent",
    status: "pending",
    location: "Main Street, Sector 15",
    reportedAt: "2024-01-15T10:30:00Z",
    assignedTo: "Engineering Team A",
    estimatedResolution: "2024-01-17",
    reporter: {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91-9876543210",
      role: "Local Resident",
      avatar: ""
    },
    timeline: [
      {
        id: 1,
        title: "Issue Reported",
        description: "Reported by Priya Sharma via mobile app",
        timestamp: "2024-01-15T10:30:00Z",
        status: "completed"
      },
      {
        id: 2,
        title: "Initial Assessment",
        description: "Issue classified as urgent priority",
        timestamp: "2024-01-15T11:15:00Z", 
        status: "completed"
      },
      {
        id: 3,
        title: "Team Assignment",
        description: "Assigned to Engineering Team A",
        timestamp: "2024-01-15T12:00:00Z",
        status: "completed"
      },
      {
        id: 4,
        title: "Site Inspection",
        description: "Team scheduled for site visit",
        timestamp: "2024-01-16T09:00:00Z",
        status: "pending"
      },
      {
        id: 5,
        title: "Repair Work",
        description: "Estimated completion",
        timestamp: "2024-01-17T17:00:00Z",
        status: "upcoming"
      }
    ]
  };

  const sendMessage = () => {
    if (message.trim()) {
      setChatMessages([...chatMessages, {
        id: chatMessages.length + 1,
        sender: "Admin",
        message: message,
        timestamp: new Date().toISOString(),
        isUser: true
      }]);
      setMessage("");
    }
  };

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link to="/issues">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Issues
          </Button>
        </Link>
       {/* Header */}
<div className="flex items-center space-x-4">
  <Link to="/issues">
    <Button variant="outline" size="sm">
      <ArrowLeft className="h-4 w-4 mr-2" />
      Back to Issues
    </Button>
  </Link>
</div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Issue Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Issue Info Card */}
          <Card className="prototype-card border-dashed border-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                    {issue.id}
                  </span>
                  {getPriorityBadge(issue.priority)}
                  {getStatusBadge(issue.status)}
                </div>
                <Badge variant="outline" className="prototype-dept-tag">
                  {issue.department}
                </Badge>
              </div>
              <CardTitle className="text-2xl">{issue.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{issue.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span>{issue.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 text-accent" />
                  <span>Reported: {formatDate(issue.reportedAt)}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Building className="h-4 w-4 text-accent" />
                  <span>Assigned to: {issue.assignedTo}</span>
                </div>
                {issue.estimatedResolution && (
                  <div className="flex items-center space-x-2 text-success">
                    <Clock className="h-4 w-4" />
                    <span>Est. Resolution: {new Date(issue.estimatedResolution).toLocaleDateString('en-IN')}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="prototype-card border-dashed">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>Issue Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {issue.timeline.map((event, index) => (
                  <div key={event.id} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-2 ${
                      event.status === 'completed' ? 'bg-success' :
                      event.status === 'pending' ? 'bg-warning' : 'bg-muted'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">{event.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(event.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reporter Info */}
          <Card className="prototype-card border-dashed">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-primary" />
                <span>Reported By</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {issue.reporter.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{issue.reporter.name}</p>
                  <p className="text-sm text-muted-foreground">{issue.reporter.role}</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{issue.reporter.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{issue.reporter.phone}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="prototype-card border-dashed">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" variant="default">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Update Status
              </Button>
              <Button className="w-full" variant="outline">
                <MapPin className="h-4 w-4 mr-2" />
                View on Map
              </Button>
              <Button className="w-full" variant="outline">
                <Phone className="h-4 w-4 mr-2" />
                Call Reporter
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Chat Section */}
      <Card className="prototype-card border-dashed border-2 bg-gradient-to-br from-background to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            <span>Communication Thread</span>
            <Badge variant="outline" className="ml-auto">Live Chat</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Messages */}
          <div className="h-64 overflow-y-auto space-y-3 p-4 bg-muted/20 rounded-lg">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    msg.isUser
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border shadow-sm'
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                  <p className={`text-xs mt-1 ${
                    msg.isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {msg.sender} • {formatDate(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              className="flex-1"
            />
            <Button onClick={sendMessage} size="sm">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IssueDetail;