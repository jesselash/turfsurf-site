# Turf Surf Portfolio Website

A modern, responsive portfolio and mentorship platform built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

✨ **Three Main Pages**
- **Home**: Hero section with portfolio grid showcase
- **Contact**: Contact form with validation and contact information
- **Mentorship**: Team member showcase with expert profiles

🎨 **Design**
- Neon lime green (#CCFF00) accents on dark backgrounds (#1a1a1a)
- Fully responsive design (mobile, tablet, desktop)
- Smooth transitions and hover effects
- Professional typography and spacing

📱 **Responsive Layout**
- Desktop (1024px+): 3-column grids
- Tablet (768px-1023px): 2-column grids
- Mobile (<768px): 1-column stacked layout

🚀 **Tech Stack**
- Next.js 14+ with App Router
- React 18+
- TypeScript for type safety
- Tailwind CSS for styling
- ESLint for code quality

## Project Structure

```
turfsurf-site/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with Header/Footer
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── contact/
│   │   │   └── page.tsx        # Contact page
│   │   └── mentorship/
│   │       └── page.tsx        # Mentorship page
│   └── components/
│       ├── Header.tsx          # Navigation header
│       ├── Footer.tsx          # Footer with links
│       ├── Hero.tsx            # Hero section
│       ├── PortfolioGrid.tsx   # Portfolio showcase grid
│       ├── TeamGrid.tsx        # Mentorship team grid
│       ├── ContactForm.tsx     # Contact form component
│       └── PlaceholderImage.tsx# Grey placeholder rectangles
├── public/
│   └── assets/                 # Image assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
├── postcss.config.js
└── .eslintrc.json
```

## Getting Started

### Prerequisites
- Node.js 18+ (with npm or yarn)

### Installation

1. Navigate to the project directory:
```bash
cd turfsurf-site
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Color Palette

- **Primary Dark**: `#1a1a1a` (backgrounds)
- **Neon Lime**: `#CCFF00` (accents, highlights, hover states)
- **Placeholder Grey**: `#e0e0e0` (image placeholders)
- **Text**: `#ffffff` or `#f0f0f0` (readable on dark)

## Components

### PlaceholderImage
Reusable grey placeholder rectangle for images (768x576px default).

### Header
Sticky navigation bar with logo and links to Home, Contact, and Mentorship pages.

### Footer
Footer section with quick links, social media, and copyright information.

### Hero
Large hero section with title, subtitle, and call-to-action buttons.

### PortfolioGrid
Responsive grid of portfolio items (6 items) with category tags and descriptions.

### ContactForm
Contact form with name, email, and message fields. Includes validation and success feedback.

### TeamGrid
Grid of mentorship team members (6 members) with photos, titles, and bios.

## Responsive Breakpoints

Using Tailwind CSS breakpoints:
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

## Customization

### Adding Portfolio Items
Edit `src/components/PortfolioGrid.tsx` and modify the `portfolioItems` array.

### Adding Team Members
Edit `src/components/TeamGrid.tsx` and modify the `teamMembers` array.

### Updating Colors
Edit `tailwind.config.js` to modify the color palette in the `theme.extend.colors` section.

### Adding Images
1. Place images in `public/assets/`
2. Import using Next.js Image component for optimization
3. Replace PlaceholderImage components as needed

## Performance

- Optimized for Core Web Vitals
- Server-side rendering for fast initial load
- Automatic image optimization
- CSS-in-JS with Tailwind for minimal bundle size

## Accessibility

- Semantic HTML structure
- High contrast ratios (neon lime on dark meets WCAG AA)
- Keyboard navigation support
- ARIA labels where appropriate

## Production Deployment

This site is ready for deployment to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Docker containers

## License

© 2024 Turf Surf. All rights reserved.

## Support

For questions or issues, please contact: hello@turfsurf.com
# Deployment force
