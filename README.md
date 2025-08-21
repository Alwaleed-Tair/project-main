# Lobk Organization Website

A modern, responsive website for Lobk Organization built with Next.js 14, featuring Arabic-first RTL support with English toggle, beautiful UI components, and comprehensive functionality for a nonprofit youth empowerment organization.

## 🌟 Features

### Core Functionality
- **Arabic-first RTL** with English language toggle
- **Responsive design** optimized for all device sizes  
- **Modern UI** with Lobk brand colors and styling
- **Accessibility-compliant** with keyboard navigation and screen reader support
- **SEO optimized** with metadata, OpenGraph, and sitemap

### Pages & Components
- **Homepage** with hero section, highlights, programs preview, impact stats, and partners
- **Advisings** with search, filters, and detailed program pages
- **Workshops** with registration functionality
- **Achievements** timeline and gallery
- **News** section with article details
- **About** page with mission and team
- **Contact** form with validation

### Interactive Features
- Multi-step application modal with client-side validation
- Animated counters and smooth transitions
- Search and filter functionality
- Language switching with localStorage persistence
- Newsletter signup
- Responsive navigation

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts
│   ├── page.tsx           # Homepage
│   ├── advisings/         # Mentoring programs
│   ├── workshops/         # Workshop pages  
│   ├── achievements/      # Organization achievements
│   ├── news/             # News and updates
│   ├── about/            # About page
│   └── contact/          # Contact page
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components
│   ├── Navbar.tsx       # Navigation component
│   ├── Footer.tsx       # Footer component
│   └── ...              # Other components
├── data/                # JSON data files
│   ├── ar/             # Arabic content
│   └── en/             # English content
├── lib/                # Utility functions
│   ├── i18n.ts         # Internationalization
│   └── utils.ts        # Helper functions
└── public/             # Static assets
    └── placeholders/   # Placeholder images
```

## 🎨 Design System

### Brand Colors
- **Primary**: `#0EA5E9` (Sky blue)
- **Secondary**: `#16A34A` (Green) 
- **Dark**: `#0B1220` (Navy)
- **Light**: `#F6F9FC` (Light gray)

### Typography
- **Arabic**: Tajawal font family
- **English**: Inter font family
- **Spacing**: 8px grid system
- **Border radius**: Rounded-2xl for modern look

### Components
- Consistent hover states and micro-interactions
- Subtle shadows and gradients
- Accessibility-focused with proper ARIA labels
- Mobile-first responsive design

## 🌐 Internationalization

The site supports Arabic (default) and English with:
- **RTL/LTR** automatic switching
- **JSON-based translations** in `/data/ar/` and `/data/en/`
- **Font switching** between Tajawal and Inter
- **Persistent language selection** via localStorage

## 📱 Responsive Design

Breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## ♿ Accessibility

- Skip-to-content link
- Keyboard navigation support
- Focus indicators
- Screen reader compatible
- High contrast ratios
- Reduced motion support

## 🔧 Development

### Adding New Pages
1. Create page component in appropriate `/app` directory
2. Add translations to JSON files in `/data/ar/` and `/data/en/`
3. Update navigation in `components/Navbar.tsx`
4. Add to footer links in `components/Footer.tsx`

### Adding New Components
1. Create component in `/components` directory
2. Follow existing patterns for props and styling
3. Include accessibility attributes
4. Add hover states and animations

### Data Management
- All content stored in JSON files under `/data/`
- Separate Arabic and English versions
- Mock data for development and demo purposes

## 📦 Dependencies

### Core
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations

### UI Components
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **clsx** - Conditional styling

### Fonts
- **Tajawal** - Arabic typography
- **Inter** - English typography

## 🚀 Deployment

The site is configured for static export and can be deployed to:
- Vercel (recommended)
- Netlify  
- GitHub Pages
- Any static hosting provider

Build command: `npm run build`
Output directory: `out/`

## 📄 License

© 2025 Lobk Organization. All rights reserved.

---

Built with ❤️ by the Lobk Team using modern web technologies for an exceptional user experience.

# Hi