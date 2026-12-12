# Brooch Frontend

This is the frontend application for Brooch, a real estate platform built with Next.js 15 and featuring a custom color system with Tailwind CSS v4.

## Brooch Color System

This project implements a comprehensive color system with four main color families:

- **Royal Purple (Primary)** - `#74006F` - Main brand color for primary actions and branding
- **Teal (Secondary)** - `#1b7979` - Supporting color for balance and calm elements  
- **Sun Gold (Tertiary)** - `#f2c75b` - Warm accent color for highlights and call-to-actions
- **Blush Pink (Accent)** - `#fcdf3` - Special accent for decorative elements

Each color family includes 5 shades (100, 300, 500, 700, 900) for versatile design applications.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or  
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Color System Usage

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

## Project Structure

```
app/
  ├── (auth-flow)/          # Authentication flow pages
  ├── login/                # Login page
  ├── forgot-password/      # Password reset page
  ├── verify-otp/           # OTP verification page
  ├── page.tsx              # Homepage
  ├── layout.tsx            # Root layout
  └── globals.css           # Global styles and color system

components/
  ├── auth/                 # Authentication components
  └── ui/                   # Reusable UI components

public/                     # Static assets (images, icons, SVGs)
```

## Technology Stack

- **Next.js 15** with App Router and Turbopack
- **Tailwind CSS v4** with custom color system
- **TypeScript** for type safety
- **React 19** for UI components
- **Namian Font** (Google Fonts) for typography

## License

This project is licensed under the [MIT License](./LICENSE).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
