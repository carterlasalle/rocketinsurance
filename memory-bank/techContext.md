# Technical Context

## Technologies Used

The Rocket Insurance website is built using the following technologies:

1. **Next.js 14**: A React framework for building server-rendered applications with features like file-based routing, API routes, and optimized performance.

2. **React 18**: A JavaScript library for building user interfaces with a component-based architecture.

3. **TypeScript 5**: A strongly typed programming language that builds on JavaScript, providing better tooling and error detection.

4. **Tailwind CSS 4**: A utility-first CSS framework for rapidly building custom user interfaces without writing custom CSS.

5. **Shadcn UI**: A collection of reusable components built with Radix UI and Tailwind CSS, providing accessible and customizable UI elements.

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

## Technical Constraints

1. **Browser Compatibility**: The website should support modern browsers (Chrome, Firefox, Safari, Edge) with a focus on progressive enhancement for older browsers.

2. **Accessibility**: All components must meet WCAG 2.1 AA standards to ensure the site is accessible to users with disabilities.

3. **Performance**: The website should achieve a high score on Lighthouse performance metrics, with a focus on Core Web Vitals.

4. **Responsive Design**: The website must provide an optimal experience across a wide range of devices, from mobile phones to large desktop screens.

5. **SEO**: The website should be optimized for search engines with proper metadata, semantic HTML, and server-side rendering for critical pages.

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