# EventFlow - Event Management Platform

## Overview

EventFlow is a comprehensive event management platform built with React, Express.js, and PostgreSQL. The application enables users to create, manage, and register for events with a focus on professional planning tools and user experience. It features a modern design system using shadcn/ui components, real-time data management with TanStack Query, and a robust backend API for handling events, registrations, and contact inquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for consistent type safety across the stack
- **API Design**: RESTful API with structured error handling and request logging
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Storage Interface**: Abstract storage interface with in-memory implementation for development

### Database and ORM
- **Database**: PostgreSQL as the primary data store
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Connection**: Neon serverless PostgreSQL driver for cloud database connectivity
- **Schema Management**: Drizzle Kit for database migrations and schema management

### Data Models
- **Events**: Core entity with title, description, category, date/time, location, pricing, and attendance limits
- **Registrations**: User registrations linked to events with contact information and dietary preferences
- **Contacts**: Business inquiries with event planning details and requirements

### Development and Build
- **Development Server**: Hot module replacement with Vite's dev server
- **Production Build**: Static file serving with Express.js for SPA deployment
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Organized imports with @ aliases for clean module resolution

### Component Architecture
- **Design System**: Consistent component library with variant-based styling
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Modal System**: Radix UI dialog primitives for accessible modal interactions
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Error Handling and Logging
- **API Logging**: Request/response logging with performance metrics
- **Error Boundaries**: Comprehensive error handling with user-friendly messages
- **Toast Notifications**: Radix UI toast system for user feedback

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Environment Variables**: DATABASE_URL for secure database connection management

### UI and Design
- **Radix UI**: Comprehensive primitive components for accessibility and functionality
- **Lucide React**: Icon library for consistent visual elements
- **Google Fonts**: Typography with Inter, Open Sans, and custom font loading

### Development Tools
- **Replit Integration**: Development environment support with runtime error overlays
- **Cartographer**: Development-time navigation and debugging tools
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation
- **Zod**: Runtime type validation and schema definition

### Utilities
- **date-fns**: Date manipulation and formatting utilities
- **clsx**: Conditional CSS class composition
- **class-variance-authority**: Type-safe variant-based component styling
- **nanoid**: Unique ID generation for client-side operations
