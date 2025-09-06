import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { insertRegistrationSchema, Event } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface RegistrationModalProps {
  event: Event;
  isOpen: boolean;
  onClose: () => void;
}

const registrationFormSchema = insertRegistrationSchema.extend({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Valid email is required"),
});

type RegistrationFormData = z.infer<typeof registrationFormSchema>;

export default function RegistrationModal({ event, isOpen, onClose }: RegistrationModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationFormSchema),
    defaultValues: {
      eventId: event.id,
      fullName: "",
      email: "",
      phone: "",
      dietaryRestrictions: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: RegistrationFormData) => {
      const response = await apiRequest("POST", "/api/registrations", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Registration Successful!",
        description: `You have successfully registered for ${event.title}`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/registrations'] });
      onClose();
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Registration Failed",
        description: error.message || "Failed to register for event",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: RegistrationFormData) => {
    registerMutation.mutate(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-registration">
        <DialogHeader>
          <DialogTitle className="text-center">
            Event Registration
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Register for {event.title}
          </p>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              {...form.register("fullName")}
              placeholder="Enter your full name"
              data-testid="input-fullname"
            />
            {form.formState.errors.fullName && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.fullName.message}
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
              data-testid="input-email"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive mt-1">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              {...form.register("phone")}
              placeholder="(555) 123-4567"
              data-testid="input-phone"
            />
          </div>

          <div>
            <Label htmlFor="dietaryRestrictions">Dietary Restrictions</Label>
            <Select onValueChange={(value) => form.setValue("dietaryRestrictions", value)}>
              <SelectTrigger data-testid="select-dietary">
                <SelectValue placeholder="Select dietary restrictions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="vegetarian">Vegetarian</SelectItem>
                <SelectItem value="vegan">Vegan</SelectItem>
                <SelectItem value="gluten-free">Gluten-free</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-4 pt-4">
            <Button 
              type="submit" 
              className="flex-1" 
              disabled={registerMutation.isPending}
              data-testid="button-complete-registration"
            >
              {registerMutation.isPending ? (
                <>
                  <div className="loading-spinner mr-2" />
                  Registering...
                </>
              ) : (
                "Complete Registration"
              )}
            </Button>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={onClose}
              data-testid="button-cancel-registration"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
