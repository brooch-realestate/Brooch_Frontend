# Brooch Frontend

This is the frontend application for Brooch, built with Next.js 15 and featuring a custom color system with Tailwind CSS v4.

## Brooch Color System

This project implements a comprehensive color system with four main color families:

- **Royal Purple (Primary)** - `#74006F` - Main brand color for primary actions and branding
- **Teal (Secondary)** - `#1b7979` - Supporting color for balance and calm elements  
- **Sun Gold (Tertiary)** - `#f2c75b` - Warm accent color for highlights and call-to-actions
- **Blush Pink (Accent)** - `#fcdf31` - Special accent for decorative elements

Each color family includes 5 shades (100, 300, 500, 700, 900) for versatile design applications.

### Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Color System Usage

**Tailwind Classes:**
```tsx
className="bg-primary-500"        // Royal purple background
className="text-secondary-700"    // Dark teal text
className="border-tertiary-300"   // Light sun gold border
className="hover:bg-accent-500"   // Blush pink hover state
```

**CSS Variables:**
```css
color: var(--primary-500);           // Royal purple
background: var(--secondary-100);    // Light teal
border-color: var(--tertiary-700);   // Medium sun gold
```

### Project Structure

```
app/
  ├── page.tsx              # Homepage showcasing the color system
  ├── colors/               # Complete color palette reference
  ├── components/           # UI components demo page
  └── globals.css           # Color system definitions

components/
  └── ui/
      └── BroochComponents.tsx  # Reusable themed components

types/
  └── colors.ts             # TypeScript definitions for colors

COLORS.md                   # Detailed color system documentation
```

### Available Routes

- `/` - Homepage with color system overview
- `/colors` - Interactive color palette reference  
- `/components` - Pre-built component examples

### Development

This project uses:
- **Next.js 15** with App Router and Turbopack
- **Tailwind CSS v4** with custom color system
- **TypeScript** for type safety
- **React 19** for UI components

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or  
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Color Documentation

See `COLORS.md` for comprehensive documentation of the Brooch color system, including usage guidelines, accessibility notes, and design patterns.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
