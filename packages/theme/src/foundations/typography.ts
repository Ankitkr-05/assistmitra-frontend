import type { TypographyVariantsOptions } from "@mui/material/styles";

export const typography: TypographyVariantsOptions = {
  fontFamily: [
    "Inter",
    "Manrope",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "Roboto",
    '"Helvetica Neue"',
    "Arial",
    "sans-serif",
  ].join(","),

  h1: {
    fontFamily: "Manrope",
    fontSize: "3.5rem",
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
  },

  h2: {
    fontFamily: "Manrope",
    fontSize: "3rem",
    fontWeight: 700,
    lineHeight: 1.25,
    letterSpacing: "-0.02em",
  },

  h3: {
    fontFamily: "Manrope",
    fontSize: "2.5rem",
    fontWeight: 600,
    lineHeight: 1.3,
  },

  h4: {
    fontFamily: "Manrope",
    fontSize: "2rem",
    fontWeight: 600,
    lineHeight: 1.35,
  },

  h5: {
    fontFamily: "Manrope",
    fontSize: "1.5rem",
    fontWeight: 600,
    lineHeight: 1.4,
  },

  h6: {
    fontFamily: "Manrope",
    fontSize: "1.25rem",
    fontWeight: 600,
    lineHeight: 1.4,
  },

  subtitle1: {
    fontSize: "1rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },

  subtitle2: {
    fontSize: "0.875rem",
    fontWeight: 500,
    lineHeight: 1.5,
  },

  body1: {
    fontSize: "1rem",
    fontWeight: 400,
    lineHeight: 1.7,
  },

  body2: {
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.6,
  },

  button: {
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.95rem",
  },

  caption: {
    fontSize: "0.75rem",
    fontWeight: 400,
    lineHeight: 1.4,
  },

  overline: {
    fontSize: "0.75rem",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
};