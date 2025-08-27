# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start development server**: `npm run dev` (runs Vite dev server with HMR on host 0.0.0.0:5173)
- **Build for production**: `npm run build` (runs TypeScript compiler + Vite build)
- **Lint code**: `npm run lint` (runs ESLint with TypeScript integration)
- **Preview production build**: `npm run preview` (serves built files)

## Architecture & Structure

This is a React + TypeScript + Vite application for the WorkSauce HR platform with the following characteristics:

### Tech Stack
- **React 19** with TypeScript and React Router DOM
- **Vite** for build tooling with SWC for Fast Refresh
- **Tailwind CSS v4** with custom theme and scrollbar-hide plugin
- **Framer Motion** for animations (being phased out in favor of Tailwind animations)
- **React Lottie Player** for animation assets
- **React Icons** for UI icons
- **ESLint** with TypeScript, React hooks, and React refresh rules

### Project Structure
- `src/main.tsx` - Application entry point with React Router
- `src/App.tsx` - Router configuration with React Router DOM
- `src/pages/` - Page components (LandingPage with SEO hooks)
- `src/components/` - Reusable components organized by feature
  - `landing/` - Landing page components (Header, Hero, Footer, Landing)
  - `layout/` - Layout components
  - `common/` - Shared components (Logo, etc.)
- `src/assets/` - Static assets
  - `fonts/` - Custom fonts (Pretendard Variable)
  - `images/` - Image assets
  - `lotties/` - Lottie animation files
- `src/hooks/` - Custom React hooks (usePageSEO, useSectionNavigation, useIsMobile)

### Design System & Styling

#### Tailwind CSS Configuration
- **Custom theme**: Pretendard as default sans-serif font family
- **Container pattern**: Use `container mx-auto px-6 lg:px-8` for consistent layouts
- **Responsive design**: Mobile-first approach with md/lg breakpoints
- **Scroll behavior**: CSS scroll-snap with `snap-y snap-mandatory` and `snap-start`

#### Font System
- **Primary font**: Pretendard Variable (45-920 weight range)
- **Font loading**: Optimized with `font-display: swap`
- **Fallback**: system-ui, Avenir, Helvetica, Arial, sans-serif

#### Animation Strategy
- **Preference**: Use Tailwind CSS transitions over Framer Motion where possible
- **Common patterns**: `transition-all duration-200`, `hover:scale-105`, `active:scale-95`
- **Complex animations**: Framer Motion for page transitions and complex sequences

### Component Architecture

#### Landing Page Structure
```
Landing (responsive container)
├── Header (fixed navigation)
├── main (scroll container with snap)
    ├── HeroSection (snap-start)
    └── Footer (snap-start)
```

#### Responsive Behavior
- **Mobile detection**: Custom `useIsMobile` hook (768px breakpoint)
- **Conditional rendering**: Separate Mobile/Desktop components for different UX
- **Scroll behavior**: Disabled scroll-snap on mobile, enabled on desktop

#### Header Component
- **Navigation**: External links (GitBook docs) and internal routes
- **Mobile menu**: Modern dropdown with blur backdrop and gradient header
- **Icons**: React Icons with hover animations
- **Responsive**: Hamburger menu below md breakpoint

### Configuration Files
- `vite.config.ts` - Vite config with React SWC and Tailwind CSS plugins
- `eslint.config.js` - Flat ESLint config with TypeScript type-checking
- `tsconfig.json` - Root config referencing app and node configs
- `src/index.css` - Global styles with Tailwind imports and font definitions

### Development Guidelines

#### Code Style
- **Prefer TypeScript interfaces** over types for object shapes
- **Use modern React patterns**: No React.FC, prefer function declarations
- **Component organization**: Extract reusable components, avoid render functions
- **Import organization**: Absolute imports from `src/`, relative for same directory

#### Performance Optimizations
- **Lazy loading**: Consider code splitting for large components
- **Asset optimization**: Use appropriate image formats, optimize Lottie files
- **Font loading**: Preload critical fonts, use font-display strategies
- **Bundle analysis**: Monitor bundle size, especially with animation libraries

#### SEO & Meta
- **Page SEO**: Use `usePageSEO` hook for title, description, and OG tags
- **Semantic HTML**: Use proper semantic elements (main, section, header, footer)
- **Accessibility**: Include proper ARIA labels and keyboard navigation

### Common Patterns

#### Responsive Container
```tsx
<div className="container mx-auto px-6 lg:px-8">
  {/* Content */}
</div>
```

#### Scroll Snap Section
```tsx
<section className="h-screen snap-start">
  {/* Full height section content */}
</section>
```

#### Conditional Rendering by Device
```tsx
const isMobile = useIsMobile();
return isMobile ? <MobileComponent /> : <DesktopComponent />;
```