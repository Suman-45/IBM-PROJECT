import { Link } from "wouter";
import { Calendar, Users, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Event } from "@shared/schema";
import EventCard from "@/components/event-card";
import EventFilters from "@/components/event-filters";
import ContactForm from "@/components/contact-form";
import { useState } from "react";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const filteredEvents = events.filter(event => {
    if (selectedCategory === "all") return true;
    return event.category.toLowerCase() === selectedCategory.toLowerCase();
  }).slice(0, 3); // Show only first 3 events on home page

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Create Unforgettable Events with Professional Planning Tools
              </h1>
              <p className="text-xl mb-8 text-white/90">
                From corporate conferences to intimate gatherings, EventFlow provides everything you need to plan, manage, and execute successful events that leave lasting impressions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/create">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary hover:bg-gray-100 w-full sm:w-auto"
                    data-testid="button-get-started"
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/events">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto"
                    data-testid="button-view-demo"
                  >
                    View Events
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:text-right">
              <img 
                src="https://images.unsplash.com/photo-1559223607-b4d0555ae227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Event planning workspace" 
                className="rounded-xl shadow-2xl w-full h-auto max-w-lg mx-auto"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features for Every Event</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to plan, promote, and execute successful events from start to finish.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 bg-background card-hover" data-testid="card-feature-creation">
              <CardContent className="pt-6">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Event Creation</h3>
                <p className="text-muted-foreground">Create detailed events with custom fields, scheduling, and venue management in minutes.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 bg-background card-hover" data-testid="card-feature-management">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-accent h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Guest Management</h3>
                <p className="text-muted-foreground">Handle RSVPs, track attendance, and communicate with attendees seamlessly.</p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 bg-background card-hover" data-testid="card-feature-analytics">
              <CardContent className="pt-6">
                <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="text-green-500 h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Analytics & Insights</h3>
                <p className="text-muted-foreground">Get detailed reports on registration, attendance, and event performance.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Event Discovery Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Discover Amazing Events</h2>
              <p className="text-muted-foreground">Find events that match your interests and connect with like-minded people.</p>
            </div>
            <Link href="/events">
              <Button 
                className="mt-4 md:mt-0"
                data-testid="button-view-all-events"
              >
                View All Events
              </Button>
            </Link>
          </div>
          
          <EventFilters 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-6" data-testid={`skeleton-event-${i}`}>
                  <CardContent>
                    <div className="animate-pulse">
                      <div className="bg-muted h-48 rounded mb-4"></div>
                      <div className="bg-muted h-4 rounded mb-2"></div>
                      <div className="bg-muted h-4 rounded w-3/4"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <div className="col-span-full text-center py-12" data-testid="text-no-events">
                  <p className="text-muted-foreground">No events found in this category.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Need Help Planning Your Event?</h2>
            <p className="text-muted-foreground">Our event planning experts are here to help you create memorable experiences.</p>
          </div>
          
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4 flex items-center">
                <Calendar className="mr-2 h-8 w-8" />
                EventFlow
              </div>
              <p className="text-muted-foreground mb-4">
                Professional event planning platform helping you create unforgettable experiences.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <div className="space-y-2 text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">Features</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Pricing</Link>
                <Link href="#" className="block hover:text-primary transition-colors">API Documentation</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Integrations</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">Help Center</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Contact Us</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Community</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Status Page</Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-muted-foreground">
                <Link href="#" className="block hover:text-primary transition-colors">About Us</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Blog</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Careers</Link>
                <Link href="#" className="block hover:text-primary transition-colors">Privacy Policy</Link>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 EventFlow. All rights reserved. Built with passion for creating amazing events.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
