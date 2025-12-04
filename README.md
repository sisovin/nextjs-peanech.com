# Peanech.com - Cambodia's Leading Property Portal

[![Next.js](https://img.shields.io/badge/Next.js-16.0.7-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.0-38B2AC)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19.2.0-61DAFB)](https://reactjs.com/)

A modern, responsive real estate platform built with Next.js 16, designed to connect buyers, sellers, and renters across Cambodia. Features a comprehensive property search system, agent management, and an intuitive user interface.

## 📸 Screenshots

### Home Page
![Home Page](public/images/HomePage.png)

*Modern homepage featuring hero search, featured properties, hot new developments, location filters, and comprehensive property listings.*

### Featured Properties
![Featured Properties](public/images/FeaturedPropertiesPage.png)

*Detailed property listings with advanced filtering, property cards, and agent information.*

## ✨ Features

### 🏠 Property Management
- **Advanced Search**: Multi-field search with location, property type, and price filters
- **Property Listings**: Comprehensive property cards with images, details, and agent info
- **Featured Properties**: Highlight premium listings
- **Hot Developments**: Showcase new condo and housing projects
- **Location Filters**: Browse properties by popular Cambodian locations

### 👥 User Experience
- **Responsive Design**: Mobile-first approach with perfect mobile experience
- **Modern UI**: Clean, professional interface using Tailwind CSS and Shadcn UI
- **Fast Performance**: Optimized with Next.js 16 and Turbopack
- **SEO Optimized**: Server-side rendering for better search engine visibility

### 🛠️ Technical Features
- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Modular, reusable React components
- **API Ready**: Environment configuration for REST API integration
- **Image Optimization**: Next.js Image component with external image support

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 16.0.7 (App Router)
- **Language**: TypeScript 5.0.0
- **Styling**: Tailwind CSS 3.4.0
- **UI Components**: Shadcn UI
- **Icons**: Font Awesome 6

### Development Tools
- **Build Tool**: Turbopack
- **Linting**: ESLint
- **Code Formatting**: Prettier
- **Package Manager**: npm

### Infrastructure
- **Deployment**: Ready for Vercel, Netlify, or any Node.js hosting
- **Database**: MySQL (planned integration)
- **API**: REST API (configured for peanech.com/api)

## 📋 Prerequisites

- Node.js 18.0 or higher
- npm or yarn package manager
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sisovin/nextjs-peanech.com.git
   cd nextjs-peanech.com
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:3000
   ```

## 📖 Usage

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project Structure
```
nextjs-peanech.com/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── layout/           # Layout components
│   │   ├── header.tsx    # Navigation header
│   │   └── footer.tsx    # Site footer
│   ├── home/             # Home page sections
│   └── property/         # Property components
├── lib/                  # Utility functions
├── public/               # Static assets
│   └── images/          # Image assets
├── types/                # TypeScript types
└── templates/           # HTML templates (reference)
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file with the following variables:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://peanech.com/api
API_BASE_URL=https://peanech.com/api

# API Authentication
API_KEY=your_api_key_here
API_SECRET=your_api_secret_here

# API Settings
API_TIMEOUT=10000
API_RETRIES=3

# Database Configuration
DATABASE_URL=your_database_url_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
```

## 🌟 Key Components

### Property Search System
- **Hero Section**: Multi-field search form with location, property type, and transaction type
- **Property Cards**: Rich property listings with images, pricing, and agent information
- **Location Filters**: Interactive location-based property discovery

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Perfect experience on tablets
- **Desktop Enhancement**: Full desktop functionality

### Performance Optimized
- **Image Optimization**: Next.js Image component with WebP support
- **Code Splitting**: Automatic code splitting for better performance
- **Static Generation**: Pre-rendered pages for fast loading

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use meaningful commit messages
- Test components thoroughly
- Maintain responsive design standards
- Follow the existing code style

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sisovin** - *Initial work* - [GitHub](https://github.com/sisovin)

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Shadcn UI** for beautiful UI components
- **Font Awesome** for the icon library
- **Cambodian Real Estate Community** for inspiration

## 📞 Support

For support, email info@peanech.com or join our community on [Discord](https://discord.gg/peanech).

---

**Peanech.com** - Cambodia's #1 Property Portal 🏠✨
