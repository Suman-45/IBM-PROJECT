import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { insertEventSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const eventFormSchema = insertEventSchema.extend({
  title: z.string().min(1, "Event title is required"),
  date: z.string().min(1, "Event date is required"),
  time: z.string().min(1, "Event time is required"),
  location: z.string().min(1, "Event location is required"),
  category: z.string().min(1, "Event category is required"),
});

type EventFormData = z.infer<typeof eventFormSchema>;

export default function CreateEvent() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const form = useForm<EventFormData>({
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      date: "",
      time: "",
      location: "",
      price: 0,
      maxAttendees: undefined,
      status: "upcoming",
      published: false,
    },
  });

  const createEventMutation = useMutation({
    mutationFn: async (data: EventFormData) => {
      const response = await apiRequest("POST", "/api/events", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Event Created!",
        description: "Your event has been created successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Create Event",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    },
  });

  const saveAndPublishMutation = useMutation({
    mutationFn: async (data: EventFormData) => {
      const eventData = { ...data, published: true };
      const response = await apiRequest("POST", "/api/events", eventData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Event Published!",
        description: "Your event has been created and published successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      setLocation("/dashboard");
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Publish Event",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    },
  });

  const onSave = (data: EventFormData) => {
    createEventMutation.mutate(data);
  };

  const onSaveAndPublish = (data: EventFormData) => {
    saveAndPublishMutation.mutate(data);
  };

  const isLoading = createEventMutation.isPending || saveAndPublishMutation.isPending;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Create New Event</h1>
          <p className="text-muted-foreground">
            Fill in the details below to create your event
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Event Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="title">Event Title *</Label>
                  <Input
                    id="title"
                    {...form.register("title")}
                    placeholder="Enter event title"
                    data-testid="input-event-title"
                  />
                  {form.formState.errors.title && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.title.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="category">Event Category *</Label>
                  <Select onValueChange={(value) => form.setValue("category", value)}>
                    <SelectTrigger data-testid="select-category">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conference">Conference</SelectItem>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="networking">Networking</SelectItem>
                      <SelectItem value="social">Social</SelectItem>
                      <SelectItem value="training">Training</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.category && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.category.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="description">Event Description</Label>
                <Textarea
                  id="description"
                  {...form.register("description")}
                  placeholder="Describe your event..."
                  className="h-24"
                  data-testid="textarea-description"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="date">Event Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    {...form.register("date")}
                    data-testid="input-date"
                  />
                  {form.formState.errors.date && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.date.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="time">Event Time *</Label>
                  <Input
                    id="time"
                    type="time"
                    {...form.register("time")}
                    data-testid="input-time"
                  />
                  {form.formState.errors.time && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.time.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="location">Venue/Location *</Label>
                  <Input
                    id="location"
                    {...form.register("location")}
                    placeholder="Event location"
                    data-testid="input-location"
                  />
                  {form.formState.errors.location && (
                    <p className="text-sm text-destructive mt-1">
                      {form.formState.errors.location.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="price">Ticket Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    min="0"
                    {...form.register("price", { valueAsNumber: true })}
                    placeholder="0"
                    data-testid="input-price"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="maxAttendees">Maximum Attendees (Optional)</Label>
                <Input
                  id="maxAttendees"
                  type="number"
                  min="1"
                  {...form.register("maxAttendees", { valueAsNumber: true })}
                  placeholder="Leave empty for unlimited"
                  data-testid="input-max-attendees"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  type="button"
                  onClick={form.handleSubmit(onSave)}
                  disabled={isLoading}
                  className="flex-1"
                  data-testid="button-save-event"
                >
                  {createEventMutation.isPending ? (
                    <>
                      <div className="loading-spinner mr-2" />
                      Saving...
                    </>
                  ) : (
                    "Save Event"
                  )}
                </Button>
                
                <Button 
                  type="button"
                  onClick={form.handleSubmit(onSaveAndPublish)}
                  disabled={isLoading}
                  className="flex-1 bg-accent hover:bg-accent/90"
                  data-testid="button-save-publish"
                >
                  {saveAndPublishMutation.isPending ? (
                    <>
                      <div className="loading-spinner mr-2" />
                      Publishing...
                    </>
                  ) : (
                    "Save & Publish"
                  )}
                </Button>
                
                <Button 
                  type="button"
                  variant="secondary"
                  onClick={() => setLocation("/dashboard")}
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
