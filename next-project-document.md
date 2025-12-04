# Peanech Real Estate Project Document

## Project Overview
**Project Name:** Peanech Real Estate (Cambodia PEANECH Estate)  
**Description:** A comprehensive full-stack real estate platform for Cambodia, featuring a modern Next.js frontend website, fully functional admin panel, database integration, authentication, and optional payment integrations. The platform allows users to browse properties, manage listings, and provides administrators with tools for content management, user management, and analytics.

**Key Features:**
- Complete frontend website with modern UI/UX
- Fully functional admin panel with comprehensive features
- Database with proper migrations and seed data
- Media library integration for images
- Authentication and authorization system
- Responsive design for all devices
- GitHub repository setup and maintained
- Next.js 16.0 and React 19.2 TSX compatibility achieved
- Optional: ABA PayWay integration, REST API for mobile apps

## Technology Stack
- **Frontend:** Next.js 16.0, React 19.2, React-dom 19.2, TypeScript (TSX), Tailwind CSS (latest version), Shadcn UI
- **Backend:** Next.js API routes, MySQL with connection pooling
- **Database:** MySQL with migrations and seed data
- **Version Control:** Git with GitHub repository
- **Optional Integrations:** ABA PayWay (Card Payments, Cash, JSQR for QR Code), REST API

## Project Structure
The project follows a modular structure using Next.js app router for routing, separating frontend, backend, and database components.

### Root Directory Structure
```
peanech-real-estate/
├── app/                    # Next.js app router pages and API routes
├── components/             # Reusable React components
├── lib/                    # Utility functions and configurations
├── types/                  # TypeScript type definitions
├── database/               # Database migrations and seeds
├── public/                 # Static assets
├── styles/                 # Global styles
├── .gitignore
├── package.json            # Dependencies
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── README.md
├── next-project-document.md # This document
```

### Detailed File and Folder Listing

#### 1. App Router Pages (Frontend)
**Location:** `app/`

**Main Pages:**
- `app/layout.tsx` - Root layout component
- `app/page.tsx` - Home page (converted from HomePage.html)
- `app/login/page.tsx` - Login page
- `app/register/page.tsx` - Registration page
- `app/dashboard/page.tsx` - User dashboard (converted from UserDashboard.html)
- `app/properties/page.tsx` - Property listings page
- `app/properties/[id]/page.tsx` - Property details page
- `app/search/page.tsx` - Search results page
- `app/favorites/page.tsx` - User favorites page
- `app/about/page.tsx` - About page
- `app/contact/page.tsx` - Contact page

**Admin Pages:**
- `app/admin/layout.tsx` - Admin layout
- `app/admin/page.tsx` - Admin dashboard
- `app/admin/users/page.tsx` - User management
- `app/admin/properties/page.tsx` - Property management
- `app/admin/content/page.tsx` - Content management
- `app/admin/agents/page.tsx` - Agent management
- `app/admin/finance/page.tsx` - Finance and billing
- `app/admin/reports/page.tsx` - Reports
- `app/admin/settings/page.tsx` - Settings
- `app/admin/market-analysis/page.tsx` - Market analysis

#### 2. API Routes (Backend)
**Location:** `app/api/`

**Authentication Routes:**
- `app/api/auth/login/route.ts` - User login
- `app/api/auth/register/route.ts` - User registration
- `app/api/auth/logout/route.ts` - User logout
- `app/api/auth/me/route.ts` - Get current user
- `app/api/auth/refresh/route.ts` - Refresh JWT token

**Property Routes:**
- `app/api/properties/route.ts` - List/create properties
- `app/api/properties/[id]/route.ts` - Get/update/delete property

**User Routes:**
- `app/api/users/profile/route.ts` - Get/update user profile
- `app/api/users/favorites/route.ts` - Manage favorites

**Admin Routes:**
- `app/api/admin/users/route.ts` - Admin user management
- `app/api/admin/properties/route.ts` - Admin property management
- `app/api/admin/analytics/route.ts` - Analytics data

**Media Routes:**
- `app/api/media/upload/route.ts` - Upload images
- `app/api/media/[id]/route.ts` - Manage media files

#### 3. Components
**Location:** `components/`

**UI Components:**
- `components/ui/button.tsx` - Shadcn Button component
- `components/ui/input.tsx` - Input component
- `components/ui/card.tsx` - Card component
- `components/ui/modal.tsx` - Modal component
- `components/ui/tabs.tsx` - Tabs component
- `components/ui/carousel.tsx` - Carousel component

**Layout Components:**
- `components/layout/header.tsx` - Header component
- `components/layout/footer.tsx` - Footer component
- `components/layout/navigation.tsx` - Navigation component
- `components/layout/sidebar.tsx` - Admin sidebar

**Feature Components:**
- `components/property/property-card.tsx` - Property card
- `components/property/property-grid.tsx` - Property grid
- `components/search/search-form.tsx` - Search form
- `components/auth/login-form.tsx` - Login form
- `components/auth/register-form.tsx` - Registration form
- `components/dashboard/widgets.tsx` - Dashboard widgets
- `components/admin/data-table.tsx` - Admin data table

#### 4. Library and Utilities
**Location:** `lib/`

- `lib/auth.ts` - Authentication utilities
- `lib/database.ts` - Database connection and queries
- `lib/api.ts` - API client utilities
- `lib/validation.ts` - Form validation
- `lib/upload.ts` - File upload utilities
- `lib/constants.ts` - Application constants
- `lib/utils.ts` - General utilities

#### 5. Type Definitions
**Location:** `types/`

- `types/user.ts` - User types
- `types/property.ts` - Property types
- `types/api.ts` - API response types
- `types/auth.ts` - Authentication types
- `types/admin.ts` - Admin types

#### 6. Database Files
**Location:** `database/`

**Migrations:**
- `database/migrations/001_create_users_table.sql`
- `database/migrations/002_create_properties_table.sql`
- `database/migrations/003_create_agents_table.sql`
- `database/migrations/004_create_images_table.sql`
- `database/migrations/005_create_messages_table.sql`
- `database/migrations/006_create_favorites_table.sql`
- `database/migrations/007_create_payments_table.sql` (optional)

**Seeds:**
- `database/seeds/users_seed.sql`
- `database/seeds/properties_seed.sql`
- `database/seeds/agents_seed.sql`

**Schema:**
- `database/schema.sql` - Complete database schema

#### 7. Public Assets
**Location:** `public/`

- `public/images/` - Static images
- `public/uploads/` - User uploaded images
- `public/favicon.ico` - Favicon

#### 8. Styles
**Location:** `styles/`

- `styles/globals.css` - Global CSS with Tailwind
- `styles/components.css` - Component-specific styles

## Database Design

### Tables
1. **users**
   - id (PRIMARY KEY)
   - username
   - email
   - password_hash
   - role (user/admin/agent)
   - created_at
   - updated_at

2. **properties**
   - id (PRIMARY KEY)
   - title
   - description
   - price
   - location
   - type (sale/rent)
   - bedrooms
   - bathrooms
   - area
   - agent_id (FOREIGN KEY)
   - status (active/inactive)
   - created_at
   - updated_at

3. **agents**
   - id (PRIMARY KEY)
   - user_id (FOREIGN KEY)
   - agency_name
   - phone
   - license_number
   - created_at

4. **images**
   - id (PRIMARY KEY)
   - property_id (FOREIGN KEY)
   - filename
   - path
   - alt_text
   - created_at

5. **favorites**
   - id (PRIMARY KEY)
   - user_id (FOREIGN KEY)
   - property_id (FOREIGN KEY)
   - created_at

6. **messages** (for communication)
   - id (PRIMARY KEY)
   - sender_id (FOREIGN KEY)
   - receiver_id (FOREIGN KEY)
   - subject
   - message
   - created_at

7. **payments** (optional for ABA PayWay)
   - id (PRIMARY KEY)
   - user_id (FOREIGN KEY)
   - property_id (FOREIGN KEY)
   - amount
   - payment_method
   - transaction_id
   - status
   - created_at

## Authentication and Authorization
- **Frontend Auth:** Next.js middleware for route protection
- **Backend Auth:** JWT tokens with httpOnly cookies
- **Roles:** User, Agent, Admin with role-based access
- **Security:** Password hashing, CSRF protection, input validation

## Admin Panel Features
- Dashboard with analytics and metrics
- User management (CRUD operations)
- Property listings management
- Agent and agency management
- Content management system
- Communication tools
- Finance and billing management
- Reports and analytics
- Settings configuration
- Media library for image management

## Frontend Features
- Server-side rendered pages with Next.js
- Responsive property listings with Shadcn UI components
- Advanced search and filtering
- Property details with image galleries
- User dashboard for managing favorites and profile
- Contact forms and communication
- Location-based property search
- Real estate news and guides
- Partner agency logos display

## API Endpoints (Frontend to Backend)

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh JWT token

### Property Endpoints
- `GET /api/properties` - List properties with filters
- `GET /api/properties/[id]` - Get property details
- `POST /api/properties` - Create property (agent/admin)
- `PUT /api/properties/[id]` - Update property (agent/admin)
- `DELETE /api/properties/[id]` - Delete property (admin)

### User Endpoints
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/favorites` - Get user favorites
- `POST /api/users/favorites` - Add to favorites
- `DELETE /api/users/favorites/[id]` - Remove from favorites

### Admin Endpoints
- `GET /api/admin/users` - List all users
- `GET /api/admin/properties` - List all properties
- `GET /api/admin/analytics` - Get analytics data
- `POST /api/admin/users/[id]/block` - Block user
- `POST /api/admin/properties/[id]/approve` - Approve property

### Media Endpoints
- `POST /api/media/upload` - Upload image
- `GET /api/media/[id]` - Get image
- `DELETE /api/media/[id]` - Delete image

## UI/UX Design

### Color Scheme
- **Primary:** #2563eb (Blue)
- **Primary Dark:** #1d4ed8
- **Secondary:** #059669 (Green)
- **Light:** #f8fafc
- **Dark:** #1e293b
- **Gray:** #64748b
- **Light Gray:** #e2e8f0
- **Border:** #e2e8f0

### Designed Pages
1. **Home Page** (`app/page.tsx`)
   - Hero section with search
   - Featured properties grid
   - Hot new developments
   - Location filters
   - CTA for property owners
   - News section
   - Partner logos

2. **User Dashboard** (`app/dashboard/page.tsx`)
   - Dashboard header with analogy
   - Dashboard widgets
   - User perspectives tabs
   - Performance metrics
   - Featured properties

3. **Admin Dashboard** (`app/admin/page.tsx`)
   - Analytics widgets
   - Quick actions
   - Recent activities
   - System status

4. **Property Details Page**
   - Image gallery with Shadcn Carousel
   - Property information cards
   - Agent contact modal
   - Similar properties grid

5. **Search Results Page**
   - Filter sidebar with Shadcn components
   - Property grid with pagination
   - Sort options dropdown
   - Map integration (optional)

## Optional Integrations

### ABA PayWay Integration
- **Components:** `components/payment/PaymentForm.tsx`
- **API Routes:** `app/api/payment/route.ts`
- **Features:** Card payments, cash payments, QR code generation and reading with JSQR

### REST API for Mobile Apps
- **Endpoints:** As listed in API section
- **Authentication:** JWT tokens
- **Rate Limiting:** Implemented in API routes
- **CORS:** Configured in next.config.js

## Deployment and Setup
1. **Environment Setup:**
   - Node.js 18+
   - MySQL 8.0+
   - npm or yarn

2. **Installation Steps:**
   - Clone repository
   - Install dependencies: `npm install`
   - Set up MySQL database
   - Configure environment variables (.env.local)
   - Run database migrations
   - Seed initial data
   - Start development server: `npm run dev`

3. **Build Commands:**
   - Development: `npm run dev`
   - Build: `npm run build`
   - Start production: `npm start`

4. **GitHub Repository:**
   - Initialize Git repository
   - Create GitHub repository
   - Set up CI/CD pipeline (Vercel/GitHub Actions)
   - Maintain version control with proper branching

## Development Guidelines
- Use TypeScript for type safety
- Follow Next.js best practices and app router
- Use Shadcn UI for consistent components
- Implement proper error boundaries
- Use SWR or React Query for data fetching
- Follow RESTful API design
- Implement proper validation on client and server
- Use environment variables for configuration
- Maintain responsive design principles
- Optimize images and bundle size with Next.js Image component

## Conclusion
This document provides a comprehensive overview of the Peanech Real Estate project structure, features, and implementation details using Next.js 16.0. The modular architecture ensures maintainability and scalability. The team can proceed with development based on this specification, focusing on clean code, security, and user experience.