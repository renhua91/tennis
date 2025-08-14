# TennisAI Coach

## Overview

TennisAI Coach is a comprehensive tennis video analysis platform that leverages artificial intelligence to provide detailed technical feedback and improvement recommendations. The application allows users to upload tennis match videos, which are then processed to analyze various aspects of gameplay including shot technique, court positioning, movement patterns, and tactical decisions. The system provides personalized insights and tracks progress over time to help players improve their performance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built using React with TypeScript, utilizing a modern component-based architecture:

- **UI Framework**: React with TypeScript for type safety and developer experience
- **Styling**: TailwindCSS with custom CSS variables for theming, including Nike-inspired brand colors
- **Component Library**: Radix UI components wrapped in custom shadcn/ui components for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Build Tool**: Vite for fast development and optimized production builds

The application follows a mobile-first responsive design with a bottom navigation pattern typical of mobile apps. The component structure includes reusable UI components, custom tennis-specific components (analysis charts, court heatmaps, progress tracking), and page-level components.

### Backend Architecture

The backend is built on Node.js with Express, following a RESTful API design:

- **Server Framework**: Express.js with TypeScript
- **Architecture Pattern**: Modular route-based architecture with separate storage abstraction
- **File Upload**: Multer middleware for handling video file uploads with type validation
- **Storage Interface**: Abstract storage interface (IStorage) with in-memory implementation for development
- **Database Schema**: Drizzle ORM with PostgreSQL for production data persistence
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)

The server implements comprehensive logging middleware and error handling, with development-specific features like Vite integration for hot module replacement.

### Data Storage Solutions

**Database Design**: PostgreSQL with Drizzle ORM for type-safe database operations:

- **Users Table**: Stores user authentication and profile information
- **Videos Table**: Tracks uploaded video files with metadata and processing status
- **Analysis Reports Table**: Contains detailed AI analysis results including technical metrics, movement data, and improvement suggestions
- **Training Progress Table**: Records progress tracking data over time

**File Storage**: Local file system storage for video uploads with configurable size limits and format validation.

**Development Storage**: In-memory storage implementation for development and testing, allowing rapid iteration without database setup.

### Authentication and Authorization

The system implements a basic session-based authentication pattern:

- **Session Management**: Express sessions with secure configuration
- **User Identification**: UUID-based user identification with default user support for development
- **Authorization**: Route-level authorization checks for user-specific data access

### External Service Integrations

**AI Processing Pipeline**: The application is designed to integrate with external AI services for video analysis:

- **Video Analysis**: Mock implementation with realistic tennis metrics (shot speed, accuracy, consistency)
- **Computer Vision**: Designed to integrate with CV services for movement tracking and court positioning
- **Performance Analytics**: Statistical analysis of gameplay patterns and tactical decisions

**Third-Party Services**:

- **Neon Database**: Serverless PostgreSQL database for production deployment
- **File Storage**: Local storage with provisions for cloud storage integration
- **Fonts**: Google Fonts integration for SF Pro Display typography

### Development and Build Configuration

**Development Setup**:

- **Vite Configuration**: Custom Vite setup with React plugin, path aliases, and development features
- **TypeScript**: Strict TypeScript configuration with path mapping for clean imports
- **ESM Modules**: Full ES module support across the stack
- **Hot Reload**: Vite HMR integration with Express server for seamless development

**Build Process**:

- **Frontend Build**: Vite production build with optimization and asset bundling
- **Backend Build**: esbuild compilation for Node.js deployment
- **Database Migrations**: Drizzle migrations for schema management
- **Environment Configuration**: Environment-based configuration for different deployment targets

The architecture prioritizes developer experience with TypeScript throughout, fast development cycles with Vite, and production readiness with proper error handling, logging, and scalable database design.