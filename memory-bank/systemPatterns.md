# System Patterns

## System Architecture

The Rocket Insurance website is built using a modern web stack designed for performance, maintainability, and scalability:

1. **Next.js**: The core framework providing React-based component architecture with server-side rendering capabilities for optimal performance and SEO.

2. **TypeScript**: Used throughout the codebase to ensure type safety and improved developer experience.

3. **Tailwind CSS**: Utility-first CSS framework for responsive design and consistent styling.

4. **Shadcn UI**: Component library built on Radix UI primitives providing accessible, customizable UI components.

5. **App Router**: Next.js App Router for file-based routing with nested layouts.

## Key Technical Decisions

1. **Component-Based Architecture**: The UI is built using reusable, composable components that encapsulate specific functionality and visual elements.

2. **Server-Side Rendering**: Critical pages utilize Next.js server-side rendering for optimal loading performance and SEO benefits.

3. **Progressive Enhancement**: The site is designed to work on a wide range of devices and browsers, with enhanced experiences for modern browsers.

4. **Responsive Design**: Mobile-first approach ensures optimal experience across all device sizes.

5. **Accessibility Focus**: Components are designed with accessibility in mind, using appropriate ARIA attributes and semantic HTML.

6. **File-Based Routing**: Using Next.js App Router's file-based routing system where:
   - `/src/app/page.tsx` serves the homepage
   - `/src/app/[route]/page.tsx` will serve individual routes (e.g., about, contact)
   - `/src/app/services/[service]/page.tsx` will serve nested routes for specific services

7. **Public Assets**: Static assets such as images are stored in the `/public` directory and referenced directly in components.

## Design Patterns

1. **Atomic Design Methodology**: 
   - Atoms: Basic UI components (buttons, inputs, etc.)
   - Molecules: Combinations of atoms (form groups, navigation elements)
   - Organisms: Complex UI sections (header, footer, feature sections)
   - Templates: Page layouts
   - Pages: Complete views with real content

2. **Container/Presentation Pattern**: Separation of data fetching/state management logic from presentational components.

3. **Layout Composition**: Consistent layouts applied through Next.js nested layout components.

4. **Reusable Component Library**: Common UI elements implemented as reusable components with standardized props.

5. **Responsive Patterns**: 
   - Mobile-first approach
   - Fluid typography
   - Responsive spacing
   - Adaptive layouts based on viewport size

6. **Asset Management**:
   - Testimonial images stored in `/public/testimonials/` directory
   - Image naming convention: `[name-surname].jpg`
   - Images referenced directly in components using relative paths

## Component Relationships

1. **Layout Hierarchy**:
   ```
   RootLayout
   ├── Header
   │   └── NavigationMenu
   ├── Main Content (Page-specific)
   └── Footer
   ```

2. **Home Page Structure**:
   ```
   HomePage
   ├── Hero
   ├── Features
   ├── Testimonials
   └── CTA
   ```

3. **Route Structure**:
   ```
   /                       # Home page
   ├── /about              # About page
   ├── /contact            # Contact page with form
   ├── /quote              # Quote request page with form
   └── /services           # Services overview
       ├── /commercial     # Commercial payload insurance
       └── /scientific     # Scientific payload insurance
   ```

4. **Component Dependencies**:
   - UI components depend on Shadcn UI primitives
   - Page components depend on section components
   - Section components depend on UI components
   - UI components may depend on other UI components

5. **Data Flow**:
   - Props passed down from parent to child components
   - Event handlers passed up from child to parent components
   - Shared state managed at appropriate level of component hierarchy

6. **Asset Dependencies**:
   - Testimonials component requires images at /public/testimonials/
   - Navigation components rely on route implementation for working links 