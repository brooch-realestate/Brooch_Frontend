// Brooch Theme System TypeScript Definitions

export type ColorShade = '100' | '300' | '500' | '700' | '900';
export type BroochColor = 
  | `primary-${ColorShade}` 
  | `secondary-${ColorShade}` 
  | `tertiary-${ColorShade}` 
  | `accent-${ColorShade}`;

// Updated color values
export const BROOCH_COLORS = {
  // Main colors
  'royal-purple': '#74006F',
  'teal': '#1b7979',
  'sun-gold': '#f2c75b',
  'blush-pink': '#fcdf3',

  // Primary - Royal Purple shades
  'primary-100': '#EBCDEE',
  'primary-300': '#9B3696',
  'primary-500': '#74006F',
  'primary-700': '#5E005A',
  'primary-900': '#4A0046',

  // Secondary - Teal shades
  'secondary-100': '#d5f0f0',
  'secondary-300': '#5Bafaf',
  'secondary-500': '#1b7979',
  'secondary-700': '#166060',
  'secondary-900': '#0f4c4c',

  // Tertiary - Sun Gold shades
  'tertiary-100': '#FFF5DD',
  'tertiary-300': '#F8DC95',
  'tertiary-500': '#f2c75b',
  'tertiary-700': '#D2A84A',
  'tertiary-900': '#B5913F',

  // Accent - Blush Pink shades
  'accent-100': '#FFF4FB',
  'accent-300': '#FFE0F7',
  'accent-500': '#fcdf3',
  'accent-700': '#E5ADD8',
  'accent-900': '#D39DCB',
} as const;

// Button styles
export const BUTTON_STYLES = {
  primary: 'bg-primary-500 hover:bg-primary-700 text-white',
  secondary: 'bg-secondary-500 hover:bg-secondary-700 text-white',
  tertiary: 'bg-tertiary-500 hover:bg-tertiary-700 text-black',
  accent: 'bg-accent-500 hover:bg-accent-700 text-black',
} as const;

export type ButtonStyleKey = keyof typeof BUTTON_STYLES;
