import React from "react";
import { ThemeProvider, createTheme } from "@mui/material";

// This file lets you modify the global theme of your project. Any changes here will affect all
// Material UI components throughout your website. Correspondingly, this is where you would set
// up your color palette, standard spacings, etc.
export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#303030',
      paper: '#4f4f4f',
    },
  },
  typography: {
    //fontFamily: "Roboto, Noto Sans, sans-serif",
    fontFamily: '"Special Elite", Courier, monospace',
    fontSize: 14,
    body2: {
      fontSize: 14,
    },
  },
  shape: {
    borderRadius: 5,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          marginLeft: 4,
          marginRight: 4,
          marginTop: 4,
          marginBottom: 4,
        },
        outlinedPrimary: {
          border: "2px solid",
        },
        outlinedSecondary: {
          border: "2px solid",
        },
      },
    },
  },
});

export function BookClubThemeProvider({ children }: React.PropsWithChildren) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
