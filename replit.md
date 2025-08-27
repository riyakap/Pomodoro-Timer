# Pomodoro Timer Application

## Overview

A modern, full-featured Pomodoro Timer web application built with React and Express. The application implements the classic Pomodoro Technique with 25-minute focus sessions, 5-minute short breaks, and 15-minute long breaks. Features include customizable timer settings, keyboard shortcuts, audio notifications, session tracking, and a beautiful modern UI built with shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks (useState, useEffect) with custom hooks for complex logic
- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Data Fetching**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules for modern JavaScript features
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast, optimized server-side bundling
- **Static Serving**: Express serves the built frontend in production

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for rapid prototyping
- **Local Storage**: Browser localStorage for user preferences and timer state persistence

### Component Organization
- **UI Components**: Modular shadcn/ui components in `/components/ui/`
- **Feature Components**: Timer-specific components in `/components/timer/`
- **Custom Hooks**: Reusable logic in `/hooks/` for timer state, audio, and keyboard shortcuts
- **Shared Types**: Type definitions in `/shared/` for client-server communication

### Key Features
- **Timer Logic**: Custom hook managing Pomodoro cycles, session counting, and progress tracking
- **Audio System**: Web Audio API implementation for notification sounds with user controls
- **Keyboard Shortcuts**: Global keyboard navigation (Space, R, S, M keys)
- **Settings Persistence**: LocalStorage integration for user preferences
- **Progress Tracking**: Session history, focus time tracking, and streak counting
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support across client and server
- **Vite**: Modern build tool with HMR and optimized bundling

### UI and Styling
- **shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Headless, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Modern icon library with tree-shaking support

### Backend Infrastructure
- **Express.js**: Web framework for API routes and static file serving
- **Drizzle ORM**: Type-safe PostgreSQL ORM with automatic migrations
- **Neon Database**: Serverless PostgreSQL hosting platform
- **ESBuild**: Fast JavaScript bundler for production server builds

### Development Tools
- **Replit Integration**: Replit-specific plugins for development environment
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation
- **Hookform Resolvers**: Integration between React Hook Form and validation libraries

### Audio and Interaction
- **Web Audio API**: Native browser audio for notification sounds
- **Class Variance Authority**: Type-safe component variant management
- **CLSX**: Conditional className utility for dynamic styling