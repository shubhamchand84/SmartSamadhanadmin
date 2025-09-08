import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  AlertTriangle, 
  BarChart3, 
  MapPin, 
  Settings, 
  FileText,
  Users,
  Menu,
  X
} from "lucide-react";
import logoIcon from "../assets/logo-icon.png";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { 
      href: "/", 
      label: "Dashboard", 
      icon: BarChart3, 
      description: "Overview & Statistics" 
    },
    { 
      href: "/issues", 
      label: "All Issues", 
      icon: FileText, 
      description: "Complete Issue Management" 
    },
    { 
      href: "/urgent", 
      label: "Urgent Issues", 
      icon: AlertTriangle, 
      description: "Priority Resolution Required",
      badge: "12" 
    },
    { 
      href: "/map", 
      label: "City Map", 
      icon: MapPin, 
      description: "Geographical Issue View" 
    },
    { 
      href: "/demographics", 
      label: "Demographics", 
      icon: Users, 
      description: "Issue Analysis & Trends" 
    },
    { 
      href: "/settings", 
      label: "Settings", 
      icon: Settings, 
      description: "System Configuration" 
    },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:block border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img src={logoIcon} alt="Smart Samadhaan" className="h-10 w-10" />
              <div>
                <h1 className="text-xl font-bold text-primary">Smart Samadhaan</h1>
                <p className="text-xs text-muted-foreground">Civic Issue Management</p>
              </div>
            </Link>

            {/* Navigation Items */}
            <div className="flex items-center space-x-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={cn(
                      "relative flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
                      isActive(item.href)
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-muted-foreground hover:text-primary hover:bg-accent/50"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                    {item.badge && (
                      <Badge variant="urgent" className="ml-1 h-5 text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden border-b bg-card/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <img src={logoIcon} alt="Smart Samadhaan" className="h-8 w-8" />
              <div>
                <h1 className="text-lg font-bold text-primary">Smart Samadhaan</h1>
              </div>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="border-primary/20"
            >
              {isMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="pb-4 animate-slide-up">
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg transition-colors",
                        isActive(item.href)
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-primary"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="h-5 w-5" />
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-xs opacity-70">{item.description}</p>
                        </div>
                      </div>
                      {item.badge && (
                        <Badge variant="urgent" className="h-6">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};