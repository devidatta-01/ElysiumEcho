# Elysium - Digital Afterlife Platform

## Overview

Elysium is a digital afterlife management platform designed to help users securely store digital assets, preserve memories, and create an interactive legacy for loved ones. The application features an Apple-inspired design aesthetic with a focus on emotional resonance, trust, and elegance. It provides comprehensive digital estate management capabilities including automated asset transfer, memory preservation, and AI-powered legacy features.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management
- Framer Motion for animations and transitions

**UI Framework:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- "New York" style variant from shadcn/ui
- Custom CSS variables for theming (light/dark mode support)

**Design System:**
- SF Pro Display as the primary font family (Apple-inspired)
- Custom color palette with primary (blue), secondary (purple), and accent colors
- 12px border radius as the design standard
- Extensive use of gradients and soft motion for emotional impact

**Component Structure:**
- Page-based routing with a single Home page and NotFound fallback
- Modular section components (Hero, Features, Pricing, Trust, etc.)
- Reusable UI components from shadcn/ui library
- Custom components for particles animation and navigation

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- Node.js runtime with ESM (ECMAScript Modules)
- TypeScript for type safety across the stack

**Development Approach:**
- Vite middleware integration for HMR (Hot Module Replacement) in development
- Separate build process for client (Vite) and server (esbuild)
- Custom logging middleware for API request tracking

**Storage Pattern:**
- Abstract storage interface (IStorage) for future database integration
- In-memory storage implementation (MemStorage) as the current default
- Prepared for PostgreSQL migration via Drizzle ORM

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using JavaScript Map objects
- UUID-based record identification using Node.js crypto module

**Prepared Database Schema (Drizzle ORM):**
- PostgreSQL as the target database (configured via DATABASE_URL)
- Neon serverless driver for database connectivity
- User table with UUID primary keys, username, and password fields
- Zod schema validation integrated with Drizzle

**Migration Strategy:**
- Drizzle Kit configured for schema migrations
- Schema definitions in `shared/schema.ts` for cross-stack usage
- Ready for `npm run db:push` to provision database tables

### Authentication and Authorization

**Current State:**
- User schema prepared with username/password fields
- No active authentication implementation
- Session management library (connect-pg-simple) installed for future use

**Prepared Mechanisms:**
- PostgreSQL-backed session store ready for integration
- User creation and retrieval methods in storage interface
- Zod validation schemas for user input sanitization

### External Dependencies

**Database Services:**
- Neon serverless PostgreSQL (configured but not yet provisioned)
- Connection via @neondatabase/serverless driver
- Drizzle ORM for type-safe database queries

**UI Component Libraries:**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui as the component system built on Radix
- Lucide React for consistent iconography

**Styling and Animation:**
- Tailwind CSS with PostCSS for processing
- Framer Motion for declarative animations
- Embla Carousel for carousels (if needed)

**Development Tools:**
- Replit-specific plugins for development environment integration
- Runtime error overlay for debugging
- Development banner and cartographer for Replit IDE

**Form Management:**
- React Hook Form for form state management
- @hookform/resolvers for validation integration
- Zod for schema-based validation

**Additional Libraries:**
- date-fns for date manipulation
- clsx and class-variance-authority for conditional class composition
- cmdk for command palette (if needed)
- nanoid for unique ID generation

### API Structure

**Current Routes:**
- No API endpoints currently implemented
- Route registration prepared in `server/routes.ts`
- All routes intended to be prefixed with `/api`

**Storage Interface Methods:**
- `getUser(id)` - Retrieve user by UUID
- `getUserByUsername(username)` - Retrieve user by username
- `createUser(user)` - Create new user with auto-generated UUID

### Build and Deployment

**Development:**
- `npm run dev` - Start development server with tsx
- Vite dev server with HMR for client-side changes
- Express server with middleware mode for API development

**Production Build:**
- `npm run build` - Build client with Vite, bundle server with esbuild
- Client assets output to `dist/public`
- Server bundle output to `dist/index.js`
- `npm start` - Run production server

**Type Checking:**
- `npm run check` - TypeScript type checking without emitting files
- Incremental compilation for faster checks
- Separate tsconfig for client, server, and shared code