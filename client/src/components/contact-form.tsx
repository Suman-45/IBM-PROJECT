import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Card, CardContent } from "@/components/ui/card";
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
import { insertContactSchema } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const contactFormSchema = insertContactSchema.extend({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      eventType: "",
      expectedAttendees: "",
      eventDetails: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contacts", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Inquiry",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <Card className="bg-background rounded-xl p-8">
      <CardContent className="p-0">
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="name">Your Name *</Label>
            <Input
              id="name"
              {...form.register("name")}
              placeholder="Full name"
              data-testid="input-contact-name"
            />
            {form.formState.errors.name && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              {...form.register("email")}
              placeholder="your@email.com"
              data-testid="input-contact-email"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="eventType">Event Type</Label>
            <Select onValueChange={(value) => form.setValue("eventType", value)}>
              <SelectTrigger data-testid="select-event-type">
                <SelectValue placeholder="Select event type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="not-specified">Select event type</SelectItem>
                <SelectItem value="corporate-conference">Corporate Conference</SelectItem>
                <SelectItem value="wedding">Wedding</SelectItem>
                <SelectItem value="birthday-party">Birthday Party</SelectItem>
                <SelectItem value="product-launch">Product Launch</SelectItem>
                <SelectItem value="training-workshop">Training Workshop</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="expectedAttendees">Expected Attendees</Label>
            <Select onValueChange={(value) => form.setValue("expectedAttendees", value)}>
              <SelectTrigger data-testid="select-attendees">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="not-specified">Select size</SelectItem>
                <SelectItem value="1-25">1-25 people</SelectItem>
                <SelectItem value="26-50">26-50 people</SelectItem>
                <SelectItem value="51-100">51-100 people</SelectItem>
                <SelectItem value="101-250">101-250 people</SelectItem>
                <SelectItem value="250+">250+ people</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Label htmlFor="eventDetails">Event Details</Label>
            <Textarea
              id="eventDetails"
              {...form.register("eventDetails")}
              placeholder="Tell us about your event vision, requirements, and any specific needs..."
              className="h-32"
              data-testid="textarea-event-details"
            />
          </div>

          <div className="md:col-span-2">
            <Button 
              type="submit" 
              className="w-full" 
              disabled={contactMutation.isPending}
              data-testid="button-send-inquiry"
            >
              {contactMutation.isPending ? (
                <>
                  <div className="loading-spinner mr-2" />
                  Sending...
                </>
              ) : (
                "Send Inquiry"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
