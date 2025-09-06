import { type Event, type InsertEvent, type Registration, type InsertRegistration, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Events
  getEvents(): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Registrations
  getRegistrations(eventId?: string): Promise<Registration[]>;
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  
  // Contacts
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private events: Map<string, Event>;
  private registrations: Map<string, Registration>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.events = new Map();
    this.registrations = new Map();
    this.contacts = new Map();
  }

  // Events
  async getEvents(): Promise<Event[]> {
    return Array.from(this.events.values())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      ...insertEvent,
      id,
      createdAt: new Date(),
      description: insertEvent.description ?? null,
      price: insertEvent.price ?? null,
      maxAttendees: insertEvent.maxAttendees ?? null,
      status: insertEvent.status ?? "upcoming",
      published: insertEvent.published ?? false,
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, updateData: Partial<InsertEvent>): Promise<Event | undefined> {
    const existing = this.events.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Registrations
  async getRegistrations(eventId?: string): Promise<Registration[]> {
    let registrations = Array.from(this.registrations.values());
    if (eventId) {
      registrations = registrations.filter(r => r.eventId === eventId);
    }
    return registrations.sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = {
      ...insertRegistration,
      id,
      createdAt: new Date(),
      phone: insertRegistration.phone ?? null,
      dietaryRestrictions: insertRegistration.dietaryRestrictions ?? null,
    };
    this.registrations.set(id, registration);
    return registration;
  }

  // Contacts
  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values())
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      createdAt: new Date(),
      eventType: insertContact.eventType ?? null,
      expectedAttendees: insertContact.expectedAttendees ?? null,
      eventDetails: insertContact.eventDetails ?? null,
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
