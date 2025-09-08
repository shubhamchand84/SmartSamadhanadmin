import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Layers, 
  Zap, 
  Filter,
  Search,
  Navigation
} from "lucide-react";

export const CityMap = () => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Mock data for map markers
  const issueMarkers = [
    {
      id: "ISS-2024-0234",
      title: "Pothole on Main Street",
      lat: 28.6139,
      lng: 77.2090,
      priority: "urgent",
      status: "pending",
      department: "Road & Infrastructure"
    },
    {
      id: "ISS-2024-0233",
      title: "Street light not working",
      lat: 28.6129,
      lng: 77.2295,
      priority: "medium",
      status: "resolved", 
      department: "Street Lighting"
    },
    {
      id: "ISS-2024-0232",
      title: "Garbage collection delayed",
      lat: 28.6169,
      lng: 77.2150,
      priority: "high",
      status: "pending",
      department: "Waste Management"
    }
  ];

  const filterOptions = [
    { value: "all", label: "All Issues", icon: MapPin },
    { value: "urgent", label: "Urgent Only", icon: Zap },
    { value: "road", label: "Road Issues", icon: Navigation },
    { value: "utilities", label: "Utilities", icon: Layers }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-urgent";
      case "high": return "bg-destructive";
      case "medium": return "bg-warning";
      default: return "bg-secondary";
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-primary">City Map</h1>
          <p className="text-muted-foreground">Geographical view of all civic issues across the city</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Search className="h-4 w-4 mr-2" />
            Search Location
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Layers className="h-4 w-4 mr-2" />
            Layer Controls
          </Button>
        </div>
      </div>

      {/* Map Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-accent" />
            <span>Map Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {filterOptions.map((option) => {
              const Icon = option.icon;
              return (
                <Button
                  key={option.value}
                  variant={selectedFilter === option.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(option.value)}
                  className="flex items-center space-x-2"
                >
                  <Icon className="h-4 w-4" />
                  <span>{option.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Map Container */}
      <Card className="h-[600px]">
        <CardContent className="p-0 h-full relative">
          {/* Placeholder for map integration */}
          <div className="w-full h-full bg-gradient-to-br from-accent-light/20 to-muted rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="text-center z-10">
              <MapPin className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Interactive City Map</h3>
              <p className="text-muted-foreground mb-4 max-w-md">
                This map will show real-time locations of all reported civic issues across the city with interactive markers and filtering options.
              </p>
              <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-urgent"></div>
                  <span>Urgent</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <span>High Priority</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-warning"></div>
                  <span>Medium Priority</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 rounded-full bg-success"></div>
                  <span>Resolved</span>
                </div>
              </div>
            </div>
            
            {/* Mock map markers overlay */}
            <div className="absolute inset-0">
              {issueMarkers.map((marker, index) => (
                <div
                  key={marker.id}
                  className="absolute"
                  style={{
                    left: `${20 + (index * 25)}%`,
                    top: `${30 + (index * 15)}%`,
                  }}
                >
                  <div className={`w-6 h-6 rounded-full ${getPriorityColor(marker.priority)} shadow-lg border-2 border-white cursor-pointer hover:scale-110 transition-transform`}>
                    <MapPin className="w-4 h-4 text-white m-0.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <Button size="sm" variant="secondary" className="shadow-lg">
              <Navigation className="h-4 w-4" />
            </Button>
            <Button size="sm" variant="secondary" className="shadow-lg">
              <Layers className="h-4 w-4" />
            </Button>
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
            <h4 className="text-sm font-semibold mb-2">Legend</h4>
            <div className="space-y-1 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-urgent"></div>
                <span>Critical Issues</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-destructive"></div>
                <span>High Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-warning"></div>
                <span>Medium Priority</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-success"></div>
                <span>Resolved</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issue Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {issueMarkers.map((issue) => (
          <Card key={issue.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-4">
              <div className="flex items-start justify-between mb-2">
                <Badge 
                  variant={issue.priority === "urgent" ? "urgent" : issue.priority === "high" ? "destructive" : "warning"}
                >
                  {issue.priority}
                </Badge>
                <Badge variant={issue.status === "resolved" ? "success" : "pending"}>
                  {issue.status}
                </Badge>
              </div>
              <h3 className="font-semibold text-sm mb-1">{issue.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{issue.department}</p>
              <Button size="sm" variant="outline" className="w-full">
                <MapPin className="h-3 w-3 mr-1" />
                View on Map
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CityMap;