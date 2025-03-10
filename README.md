# Rocket Payload Insurance

A modern, responsive website for Rocket Payload Insurance, providing comprehensive insurance solutions for space-bound payloads in both commercial and scientific missions.

## Project Overview

Rocket Payload Insurance is a specialized insurance provider focused on mitigating the financial risks associated with space missions. This website serves as the primary platform for potential clients to learn about our services, request quotes, and contact our team of experts.

## Features

- Modern, responsive design built with Next.js and Tailwind CSS
- Accessible UI components using Shadcn UI
- Comprehensive information about space payload insurance offerings
- Testimonials from industry leaders
- Contact and quote request capabilities

## Current Status

The project is currently in active development. The homepage with key sections (Hero, Features, Testimonials, CTA) has been implemented. Several routes and assets referenced in the navigation and components are planned but not yet implemented.

### Known Issues

- Several routes are referenced but not yet implemented: `/about`, `/services`, `/contact`, `/quote`
- Testimonial images are missing from the `/public/testimonials/` directory
- Form functionality for quote requests and contact is planned but not yet implemented

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Shadcn UI (built on Radix UI)
- **Package Manager**: Yarn

## Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- Yarn (v4.0.0 or higher)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/rocketinsurance.git
   cd rocketinsurance
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Start the development server:
   ```bash
   yarn dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

- `src/app`: Next.js App Router pages and layouts
- `src/components`: React components
  - `src/components/ui`: Shadcn UI components
  - `src/components/*.tsx`: Page-specific components
- `public`: Static assets (testimonial images should be placed here)
- `memory-bank`: Project documentation

## Planned Routes

- `/` - Home page (implemented)
- `/about` - About page (planned)
- `/services` - Services overview (planned)
  - `/services/commercial` - Commercial services details (planned)
  - `/services/scientific` - Scientific services details (planned)
- `/contact` - Contact page with form (planned)
- `/quote` - Quote request page with form (planned)

## Required Assets

The following assets need to be created and placed in the `/public/testimonials/` directory:
- `emily-chen.jpg`
- `michael-rodriguez.jpg`
- `sarah-johnson.jpg`
- `james-wilson.jpg`

## Available Scripts

- `yarn dev`: Run the development server
- `yarn build`: Build the application for production
- `yarn start`: Start the production server
- `yarn lint`: Run ESLint to check for code issues

## Documentation

Comprehensive project documentation is available in the `memory-bank` directory:

- `projectbrief.md`: Overview of the project goals and requirements
- `productContext.md`: Detailed information about the product and its purpose
- `systemPatterns.md`: Technical architecture and design patterns
- `techContext.md`: Information about the technologies used
- `activeContext.md`: Current development focus and considerations
- `progress.md`: Project progress and known issues

## Next Steps

1. Implement missing routes for About, Services, Contact, and Quote pages
2. Create or source testimonial images and place them in the correct directory
3. Build form functionality for contact and quote requests
4. Add detailed content for each page

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

For any inquiries about this project, please contact [your-email@example.com](mailto:your-email@example.com).
