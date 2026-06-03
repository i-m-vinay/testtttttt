/**
 * Centralized Design Token System matching the brand style guide
 * of I-Pro Solutions (Light Theme).
 */

export const colors = {
  primaryNavy: "#0a2d6e", // Used for brand identity, main links, headings
  secondaryNavy: "#1e293b", // Slate navy for captions, badges
  orangeCta: "#ff6b2b", // Core accent for calls to action, high priority highlights
  orangeCtaHover: "#e85a1e",
  accellxTeal: "#14b8a6", // Branding accent for AccellX sections and pages
  accellxTealHover: "#0d9488",
  successGreen: "#22c55e", // Used for checkmarks, trust signals, success states
  bgWhite: "#ffffff", // Main body background
  bgAltGray: "#f5f7fa", // Alternating section background
  borderSlate: "#e2e8f0", // Subtle separator color
  textDeep: "#1e293b", // Main readable text color (dark gray/near black)
  textMuted: "#475569", // Descriptive/auxiliary copy
  textLight: "#94a3b8", // Disabled/caption copy
};

export const typography = {
  display: "font-serif font-bold tracking-tight text-primary-navy", // Playfair Display
  heading: "font-sans font-semibold tracking-normal text-primary-navy", // Inter semi-bold
  body: "font-sans font-light leading-relaxed text-neutral-slate", // Inter light/medium
  caption: "font-sans text-xs uppercase tracking-wider text-neutral-slate", // Auxiliary descriptors
};

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
  "3xl": "64px",
};

export const radius = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
};

export const tokens = {
  colors,
  typography,
  spacing,
  radius,
};

export default tokens;
