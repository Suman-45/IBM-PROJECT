import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { Event } from "@shared/schema";
import { useState } from "react";
import RegistrationModal from "./registration-modal";

interface EventCardProps {
  event: Event;
}

const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case "upcoming":
      return "status-upcoming";
    case "ongoing":
      return "status-ongoing";
    case "completed":
      return "status-completed";
    default:
      return "bg-muted";
  }
};

const getEventImage = (category: string) => {
  switch (category.toLowerCase()) {
    case "conference":
      return "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
    case "workshop":
      return "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
    case "networking":
      return "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
    default:
      return "https://images.unsplash.com/photo-1559223607-b4d0555ae227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";
  }
};

export default function EventCard({ event }: EventCardProps) {
  const [showRegistration, setShowRegistration] = useState(false);

  const isEventEnded = event.status === "completed";
  const isEventOngoing = event.status === "ongoing";

  return (
    <>
      <Card className="bg-card rounded-xl overflow-hidden shadow-lg card-hover" data-testid={`card-event-${event.id}`}>
        <img 
          src={getEventImage(event.category)} 
          alt={`${event.category} event`}
          className="w-full h-48 object-cover"
          data-testid={`img-event-${event.id}`}
        />
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <Badge className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(event.status)}`}>
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </Badge>
            <span className="text-muted-foreground text-sm" data-testid={`text-date-${event.id}`}>
              {new Date(event.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              })}
            </span>
          </div>
          <h3 className="text-xl font-semibold mb-2" data-testid={`text-title-${event.id}`}>
            {event.title}
          </h3>
          <p className="text-muted-foreground mb-4" data-testid={`text-description-${event.id}`}>
            {event.description || "No description available"}
          </p>
          <div className="flex items-center text-muted-foreground mb-4">
            <MapPin className="mr-2 h-4 w-4" />
            <span data-testid={`text-location-${event.id}`}>{event.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-primary" data-testid={`text-price-${event.id}`}>
                {(event.price === 0 || event.price === null) ? "Free" : `$${event.price}`}
              </span>
              {event.price && event.price > 0 && (
                <span className="text-muted-foreground ml-1">per ticket</span>
              )}
            </div>
            <Button 
              onClick={() => setShowRegistration(true)}
              disabled={isEventEnded || isEventOngoing}
              className={isEventEnded || isEventOngoing ? "bg-muted text-muted-foreground cursor-not-allowed" : ""}
              data-testid={`button-rsvp-${event.id}`}
            >
              {isEventEnded ? "Event Ended" : isEventOngoing ? "In Progress" : "RSVP Now"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <RegistrationModal 
        event={event}
        isOpen={showRegistration}
        onClose={() => setShowRegistration(false)}
      />
    </>
  );
}
