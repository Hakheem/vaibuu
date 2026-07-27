/**
 * Brand Design System constants for the Vaibuu app.
 */

export const Colors = {
  // Raw brand tokens
  tokens: {
    paper: '#F2EFE3',      // Light mode background
    ink: '#14110F',        // Dark mode background / text on Paper
    matatuPink: '#FF2E7E', // Primary accent — CTAs, correct states, brand
    nairobiLime: '#C6FF3D',// Timers, active/live states, energy
    shengViolet: '#6C4CFF',// Premium/locked content, coins
    bodaYellow: '#FFC93C', // Warnings, pass, secondary highlights
    signalRed: '#FF3B30',  // Semantic wrong/skip only
  },
  
  light: {
    background: '#F2EFE3',
    text: '#14110F',
    textMuted: '#706E64',
    primary: '#FF2E7E',
    success: '#C6FF3D',
    premium: '#6C4CFF',
    warning: '#FFC93C',
    danger: '#FF3B30',
    tint: '#FF2E7E',
    icon: '#14110F',
    tabIconDefault: '#14110F80', // 50% opacity
    tabIconSelected: '#FF2E7E',
    border: '#14110F',
    cardBackground: '#F2EFE3',
    muted: '#D6D3C5',
    surface: '#FFFFFF',
  },
  
  dark: {
    background: '#14110F',
    text: '#F2EFE3',
    textMuted: '#A8A69E',
    primary: '#FF2E7E',
    success: '#C6FF3D',
    premium: '#6C4CFF',
    warning: '#FFC93C',
    danger: '#FF3B30',
    tint: '#FF2E7E',
    icon: '#F2EFE3',
    tabIconDefault: '#F2EFE380', // 50% opacity
    tabIconSelected: '#FF2E7E',
    border: '#F2EFE3',
    cardBackground: '#14110F',
    muted: '#2A2420',
    surface: '#1E1B18',
  },
};

export const Typography = {
  // Display: 32–48px, tight line-height, short bursts (1-4 words)
  display: {
    fontFamily: 'Bungee',
  },
  // Body headers: Space Grotesk Bold, 18-22px
  heading: {
    fontFamily: 'SpaceGrotesk-Bold',
  },
  // Body text: Space Grotesk Regular, 14-16px
  body: {
    fontFamily: 'SpaceGrotesk-Regular',
  },
  // Mono/utility: Space Mono, 16-24px (countdown, codes, scores)
  mono: {
    fontFamily: 'SpaceMono-Regular',
  },
};
