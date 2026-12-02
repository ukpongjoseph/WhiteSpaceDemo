import { type ThemeOptions } from "@mui/material";
import type React from "react";
import { appBreakPoints } from "./breakpoint";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    customH6: React.CSSProperties;
    customBody: React.CSSProperties;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    customH6?: React.CSSProperties;
    customBody: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    customH6: true;
    customBody: true;
  }
}

export const whitespaceTypography: ThemeOptions["typography"] = {
  fontFamily: [
    "Inter",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Segoe UI"',
    "Roboto",
    "sans-serif",
    "DM Sans",
  ].join(","),
  h1: {
    [appBreakPoints?.down("tablet")]: {
      fontSize: "2.25rem",
    },
    [appBreakPoints?.between("tablet", "laptop")]: {
      fontSize: "3.375rem",
    },
    [appBreakPoints?.only("laptop")]: {
      fontSize: "4.0rem",
    },
    [appBreakPoints?.only("desktop")]: {
      fontSize: "4.5rem",
    },
    [appBreakPoints?.only("largerDesktop")]: {
      fontSize: "4.0rem",
    },
    fontWeight: "bold",
    lineHeight: "normal",
  },
  h2: {
    [appBreakPoints?.down("tablet")]: {
      fontSize: "2.25rem",
    },
    [appBreakPoints?.between("tablet", "laptop")]: {
      fontSize: "3.375rem",
    },
    [appBreakPoints?.between("desktop", "largerDesktop")]: {
      fontSize: "4.0rem",
    },
    fontWeight: "bold",
    lineHeight: "normal",
  },
  h3: { fontSize: "3.0rem", fontWeight: "bold", lineHeight: "normal" },
  h4: { fontSize: "2.25rem", fontWeight: "bold", lineHeight: "normal" },
  h5: { fontSize: "1.75rem", fontWeight: 600, lineHeight: "2.25rem" },
  customH6: { fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 400 },
  subtitle1: { fontSize: "1.5rem", lineHeight: "2.25rem", fontWeight: 600 },
  subtitle2: { fontSize: "1.125rem", lineHeight: "1.4375rem", fontWeight: 500 },
  body1: { fontSize: "1.125rem", lineHeight: "normal", fontWeight: "bold" },
  customBody: { fontSize: "1.125rem", lineHeight: "normal", fontWeight: 500 },
  body2: { fontSize: "1.125rem", lineHeight: "1.875rem", fontWeight: 400 },
  caption: { fontSize: "1.0rem", lineHeight: "normal", fontWeight: 500 },
  overline: { fontSize: "1.0rem", lineHeight: "1.25rem", fontWeight: 400, textTransform : "none" },
  button: {
    textTransform: "none",
    fontWeight: 500,
    fontSize: "1.125rem",
    lineHeight: "1.4375rem",
  },
};
