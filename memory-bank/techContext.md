# Technical Context

## Technologies Used

The Rocket Insurance website is built using the following technologies:

1. **Next.js 14**: A React framework for building server-rendered applications with features like file-based routing, API routes, and optimized performance.

2. **React 18**: A JavaScript library for building user interfaces with a component-based architecture.

3. **TypeScript 5**: A strongly typed programming language that builds on JavaScript, providing better tooling and error detection.

4. **Tailwind CSS 4**: A utility-first CSS framework for rapidly building custom user interfaces without writing custom CSS.

5. **Shadcn UI**: A collection of reusable components built with Radix UI and Tailwind CSS, providing accessible and customizable UI components.

6. **Radix UI**: A low-level UI component library with a focus on accessibility, customization, and developer experience.

7. **Yarn**: Package manager for managing project dependencies.

## Development Setup

To set up the development environment:

1. **Prerequisites**:
   - Node.js (v18.0.0 or higher)
   - Yarn (v4.0.0 or higher)

2. **Installation**:
   ```bash
   # Clone the repository
   git clone <repository-url>
   
   # Navigate to the project directory
   cd rocketinsurance
   
   # Install dependencies
   yarn install
   ```

3. **Development Server**:
   ```bash
   # Start the development server
   yarn dev
   ```

4. **Building for Production**:
   ```bash
   # Build the application
   yarn build
   
   # Start the production server
   yarn start
   ```

5. **Static Asset Management**:
   ```bash
   # Static assets should be placed in the public directory
   # For example, testimonial images should be at:
   /public/testimonials/emily-chen.jpg
   /public/testimonials/michael-rodriguez.jpg
   /public/testimonials/sarah-johnson.jpg
   /public/testimonials/james-wilson.jpg
   ```

6. **Route Implementation**:
   ```bash
   # Routes are defined through file structure in src/app
   # To add a new route, create a corresponding directory with page.tsx:
   /src/app/about/page.tsx          # Creates /about route
   /src/app/contact/page.tsx        # Creates /contact route
   /src/app/services/page.tsx       # Creates /services route
   /src/app/services/commercial/page.tsx  # Creates /services/commercial route
   ```

## Technical Constraints

1. **Browser Compatibility**: The website should support modern browsers (Chrome, Firefox, Safari, Edge) with a focus on progressive enhancement for older browsers.

2. **Accessibility**: All components must meet WCAG 2.1 AA standards to ensure the site is accessible to users with disabilities.

3. **Performance**: The website should achieve a high score on Lighthouse performance metrics, with a focus on Core Web Vitals.

4. **Responsive Design**: The website must provide an optimal experience across a wide range of devices, from mobile phones to large desktop screens.

5. **SEO**: The website should be optimized for search engines with proper metadata, semantic HTML, and server-side rendering for critical pages.

6. **Static Asset Requirements**:
   - Image formats: Prefer WebP with JPEG fallbacks for broader compatibility
   - Image dimensions: Testimonial avatars should be square (recommended 200x200px)
   - Image optimization: All images should be compressed appropriately
   - File naming: Use hyphenated lowercase names (e.g., `first-last.jpg`)

7. **Routing Requirements**:
   - All routes referenced in navigation must exist to prevent 404 errors
   - Routes should be semantic and descriptive
   - Route structure should be logical and intuitive

## Dependencies

Key dependencies used in the project:

1. **Core Framework**:
   - next
   - react
   - react-dom
   - typescript

2. **UI and Styling**:
   - tailwindcss
   - @radix-ui/* (various components)
   - class-variance-authority
   - clsx
   - tailwind-merge

3. **Form Handling** (for future implementation):
   - react-hook-form
   - zod (for form validation)

4. **Development Tools**:
   - eslint
   - prettier
   - typescript
   - @types/* (type definitions)

## Current Technical Issues

1. **404 Errors in Static Assets**:
   - Missing testimonial images in `/public/testimonials/` directory
   - Browser console shows 404 errors for these missing assets

2. **Missing Routes**:
   - Navigation links point to non-existent routes
   - 404 errors for `/about`, `/services`, `/contact`, and `/quote` routes
   - Nested routes like `/services/commercial` also missing

3. **Navigation Structure**:
   - Header and footer navigation need to be aligned with actual implemented routes
   - Links should be updated once the routes are properly implemented 