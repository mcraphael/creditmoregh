"use client";
import * as React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const theme = createTheme({
  palette: {
    primary: { main: "#0B3D91" },
    secondary: { main: "#F6C857" },
    background: { default: "#F4F7FB", paper: "#FFFFFF" },
    text: { primary: "#111827", secondary: "#5B6474" },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: ["Inter", "Roboto", "Helvetica", "Arial", "sans-serif"].join(
      ",",
    ),
    h1: { fontSize: 60, fontWeight: 800, letterSpacing: -1.8 },
    h2: { fontSize: 42, fontWeight: 800, letterSpacing: -1.2 },
    h4: { fontWeight: 800 },
    h5: { fontSize: 24, fontWeight: 800 },
    subtitle1: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        body: {
          background: "linear-gradient(180deg, #F8FAFF 0%, #F4F7FB 100%)",
        },
        "*": { boxSizing: "border-box" },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 24 },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 18, minHeight: 46 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700, borderRadius: 999 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: "none" },
      },
    },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
