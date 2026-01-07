# Overview

Rahman Tailor is a bespoke tailoring business landing page application. It's a full-stack web application featuring a sophisticated dark-themed design with gold accents (Savile Row aesthetic), built to showcase tailoring services and capture customer inquiries through a contact form.

The application follows a monorepo structure with a React frontend, Express backend, and PostgreSQL database for storing customer inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: Shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll effects and reveal animations
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful API with typed route definitions in shared folder
- **Validation**: Zod schemas shared between client and server

## Data Storage
- **Database**: PostgreSQL via `pg` driver
- **ORM**: Drizzle ORM with drizzle-zod for schema-to-validation generation
- **Schema Location**: `shared/schema.ts` contains all database table definitions

## Project Structure
```
client/           # React frontend application
  src/
    components/   # Reusable UI components
    pages/        # Route page components
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database access layer
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route type definitions
```

## Design Patterns
- **Typed API Routes**: Route definitions in `shared/routes.ts` provide type safety across client-server boundary
- **Storage Pattern**: Database operations abstracted through `IStorage` interface in `server/storage.ts`
- **Component Library**: Shadcn/ui components provide consistent, accessible UI elements
- **CSS Variables**: Theme colors defined as HSL CSS custom properties for easy customization

## Development vs Production
- Development: Vite dev server with HMR proxied through Express
- Production: Static files built by Vite, served by Express from `dist/public`

# External Dependencies

## Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations via `npm run db:push`

## Third-Party Libraries (Frontend)
- **Google Fonts**: Playfair Display (display font) and Lato (body font)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component functionality

## Third-Party Libraries (Backend)
- **connect-pg-simple**: PostgreSQL session store (available but may not be in use)

## Build & Development
- **esbuild**: Server bundling for production
- **Vite**: Frontend bundling and development server
- **Replit Plugins**: Development banner and cartographer for Replit environment