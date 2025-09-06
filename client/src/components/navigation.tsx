import { Link, useLocation } from "wouter";
import { Calendar } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-2xl font-bold text-primary flex items-center">
              <Calendar className="mr-2 h-8 w-8" />
              EventFlow
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link 
                href="/events" 
                className={`transition-colors ${
                  isActive('/events') 
                    ? 'text-primary' 
                    : 'text-foreground hover:text-primary'
                }`}
                data-testid="link-events"
              >
                Discover Events
              </Link>
              <Link 
                href="/create" 
                className={`transition-colors ${
                  isActive('/create') 
                    ? 'text-primary' 
                    : 'text-foreground hover:text-primary'
                }`}
                data-testid="link-create"
              >
                Create Event
              </Link>
              <Link 
                href="/dashboard" 
                className={`transition-colors ${
                  isActive('/dashboard') 
                    ? 'text-primary' 
                    : 'text-foreground hover:text-primary'
                }`}
                data-testid="link-dashboard"
              >
                Dashboard
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors"
              data-testid="button-signin"
            >
              Sign In
            </button>
            <button 
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors hidden md:inline-block"
              data-testid="button-signup"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
