# Portfolio Project - Mattia Davoli

## Overview

This is a personal portfolio web application for Mattia Davoli, an Italian entrepreneur specializing in AI, blockchain, and interactive digital experiences. The application is designed as a single-page immersive experience with a home "hub" scene and multiple full-screen sections showcasing different aspects of his work and interests. The portfolio features a dark-themed design with glassmorphism effects and smooth transitions between sections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Custom hooks for portfolio state management (`usePortfolioState`)
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Design System**: Glassmorphism design with warm color palette extracted from room imagery

### Component Structure
- **Single Page Application**: No scrolling on home page, section-based navigation
- **Interactive Hotspots**: Clickable areas on hero image for navigation
- **Section Container**: Reusable full-screen section wrapper with back navigation
- **Responsive Design**: Mobile-first approach with hamburger menu
- **Accessibility**: ARIA labels, focus management, and keyboard navigation

### Navigation Model
- **Home Hub**: Central landing page with interactive hotspots
- **Full-screen Sections**: AI Projects, Ferrari Work, Hobbies, and Contact
- **Smooth Transitions**: 350ms cross-fade animations between sections
- **URL Management**: Hash-based routing for deep linking

### Theme System
- **Dual Theme Support**: Light and dark mode toggle
- **CSS Variables**: Centralized color and spacing system
- **Glassmorphism Effects**: Semi-transparent surfaces with backdrop blur
- **Color Palette**: Warm browns, chocolates, and accent reds

### Internationalization
- **Bilingual Support**: Italian (default) and English
- **Translation System**: Centralized translation object with type safety
- **Dynamic Language Switching**: Runtime language toggle

### Backend Architecture
- **Server Framework**: Express.js with TypeScript
- **Development Setup**: Vite middleware integration for hot reloading
- **API Structure**: RESTful endpoints with `/api` prefix
- **Error Handling**: Centralized error middleware
- **Logging**: Request/response logging with duration tracking

### Data Storage
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured but not actively used)
- **Schema**: User management schema with UUID primary keys
- **Storage Interface**: Abstracted storage layer with in-memory implementation

### Build System
- **Build Tool**: Vite for frontend bundling
- **TypeScript**: Strict type checking across client, server, and shared code
- **Module Resolution**: Path aliases for clean imports
- **Asset Management**: Static asset serving and preloading

### Performance Optimizations
- **Image Preloading**: Hero image preloaded for instant display
- **Code Splitting**: Component-based lazy loading
- **Font Optimization**: Google Fonts with preconnect
- **Bundle Optimization**: ESBuild for server bundling

## External Dependencies

### UI and Design
- **Shadcn/ui**: Complete UI component library built on Radix UI
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Class Variance Authority**: Component variant management
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the application
- **ESBuild**: Fast JavaScript bundling for production
- **PostCSS**: CSS processing with Autoprefixer

### Database and ORM
- **Drizzle ORM**: TypeScript ORM for database operations
- **Drizzle Kit**: Migration and schema management
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **Drizzle Zod**: Schema validation integration

### State Management and Forms
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **Zod**: Runtime type validation
- **@tanstack/react-query**: Server state management

### Routing and Navigation
- **Wouter**: Lightweight React router
- **History API**: Browser navigation management

### Fonts and Assets
- **Google Fonts (Inter)**: Primary typography
- **Custom Assets**: Hero images and portfolio content stored in attached_assets

### Development Environment
- **Replit Integration**: Development environment optimizations
- **Runtime Error Modal**: Development error handling
- **Cartographer**: Replit development tooling