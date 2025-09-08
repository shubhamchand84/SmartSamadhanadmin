import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  TrendingUp, 
  BarChart3, 
  PieChart,
  Download,
  Calendar,
  MapPin,
  Building,
  Clock
} from "lucide-react";

export const Demographics = () => {
  // Mock demographic data
  const issuesByArea = [
    { area: "Central Business District", total: 342, resolved: 289, pending: 53, population: 125000 },
    { area: "Residential Zone A", total: 189, resolved: 156, pending: 33, population: 89000 },
    { area: "Industrial Area", total: 156, resolved: 134, pending: 22, population: 45000 },
    { area: "Educational District", total: 98, resolved: 87, pending: 11, population: 67000 },
    { area: "Commercial Complex", total: 234, resolved: 198, pending: 36, population: 23000 }
  ];

  const issuesByCategory = [
    { category: "Road & Infrastructure", count: 456, percentage: 35, trend: "+12%" },
    { category: "Waste Management", count: 298, percentage: 23, trend: "-8%" },
    { category: "Street Lighting", count: 187, percentage: 14, trend: "+5%" },
    { category: "Water Supply", count: 165, percentage: 13, trend: "-3%" },
    { category: "Traffic Management", count: 134, percentage: 10, trend: "+18%" },
    { category: "Other", count: 67, percentage: 5, trend: "+2%" }
  ];

  const monthlyTrends = [
    { month: "Jan", reported: 234, resolved: 198 },
    { month: "Feb", reported: 267, resolved: 245 },
    { month: "Mar", reported: 298, resolved: 276 },
    { month: "Apr", reported: 189, resolved: 234 },
    { month: "May", reported: 156, resolved: 189 },
    { month: "Jun", reported: 203, resolved: 167 }
  ];

  const resolutionStats = {
    avgResolutionTime: "4.2 days",
    satisfactionRate: "87%",
    totalIssuesThisYear: "2,847",
    resolutionRate: "78%"
  };

  const getResolutionRate = (resolved: number, total: number) => {
    return Math.round((resolved / total) * 100);
  };

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-primary">Demographics & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive analysis of civic issue trends and resolution patterns</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-accent">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <BarChart3 className="h-4 w-4 mr-2 text-accent" />
              Total Issues
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{resolutionStats.totalIssuesThisYear}</div>
            <p className="text-xs text-muted-foreground">This year</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-success">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <TrendingUp className="h-4 w-4 mr-2 text-success" />
              Resolution Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{resolutionStats.resolutionRate}</div>
            <p className="text-xs text-muted-foreground">Issues resolved</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-warning">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Clock className="h-4 w-4 mr-2 text-warning" />
              Avg Resolution Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{resolutionStats.avgResolutionTime}</div>
            <p className="text-xs text-muted-foreground">Per issue</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
              <Users className="h-4 w-4 mr-2 text-primary" />
              Satisfaction Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{resolutionStats.satisfactionRate}</div>
            <p className="text-xs text-muted-foreground">Citizen feedback</p>
          </CardContent>
        </Card>
      </div>

      {/* Issue Distribution by Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-accent" />
            <span>Issues by Geographic Area</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {issuesByArea.map((area) => (
              <div key={area.area} className="border rounded-lg p-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{area.area}</h3>
                    <p className="text-sm text-muted-foreground">Population: {area.population.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{area.total}</div>
                      <div className="text-xs text-muted-foreground">Total Issues</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-success">{area.resolved}</div>
                      <div className="text-xs text-muted-foreground">Resolved</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-warning">{area.pending}</div>
                      <div className="text-xs text-muted-foreground">Pending</div>
                    </div>
                    <div className="text-center">
                      <Badge variant="secondary">{getResolutionRate(area.resolved, area.total)}%</Badge>
                      <div className="text-xs text-muted-foreground mt-1">Success Rate</div>
                    </div>
                  </div>
                </div>
                
                {/* Progress bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Resolution Progress</span>
                    <span>{getResolutionRate(area.resolved, area.total)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-success h-2 rounded-full transition-all duration-300"
                      style={{ width: `${getResolutionRate(area.resolved, area.total)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Issue Categories Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <PieChart className="h-5 w-5 text-accent" />
            <span>Issues by Category</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {issuesByCategory.map((category) => (
                <div key={category.category} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{category.category}</h4>
                    <p className="text-sm text-muted-foreground">{category.count} issues</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-primary">{category.percentage}%</span>
                      <Badge 
                        variant={category.trend.startsWith('+') ? "success" : "warning"}
                      >
                        {category.trend}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Visual representation placeholder */}
            <div className="flex items-center justify-center bg-muted/30 rounded-lg p-8">
              <div className="text-center">
                <PieChart className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Category Distribution</h3>
                <p className="text-sm text-muted-foreground">
                  Visual chart showing the distribution of issues across different categories
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            <span>Monthly Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Issue Reporting & Resolution</h4>
              {monthlyTrends.map((month) => (
                <div key={month.month} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{month.month} 2024</span>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="text-center">
                      <div className="text-primary font-bold">{month.reported}</div>
                      <div className="text-muted-foreground">Reported</div>
                    </div>
                    <div className="text-center">
                      <div className="text-success font-bold">{month.resolved}</div>
                      <div className="text-muted-foreground">Resolved</div>
                    </div>
                    <Badge variant={month.resolved >= month.reported ? "success" : "warning"}>
                      {month.resolved >= month.reported ? "On Track" : "Backlog"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Trend visualization placeholder */}
            <div className="flex items-center justify-center bg-muted/30 rounded-lg p-8">
              <div className="text-center">
                <BarChart3 className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Trend Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Line chart showing monthly reporting and resolution trends
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Demographics;