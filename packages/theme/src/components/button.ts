import { Components, Theme } from "@mui/material/styles";

export const button: Components<Theme>["MuiButton"] = {
  defaultProps: {
    disableElevation: true,
    variant: "contained",
  },

  styleOverrides: {
    root: {
      borderRadius: 12,
      textTransform: "none",
      fontWeight: 600,
      padding: "10px 20px",
      transition: "all 0.25s ease"
    },

    contained: {
      boxShadow: "none",

      "&:hover": {
        boxShadow: "none",
      },
    },

    outlined: {
      borderWidth: "1.5px",

      "&:hover": {
        borderWidth: "1.5px",
      },
    },

    sizeLarge: {
      padding: "12px 28px",
      fontSize: "1rem",
    },

    sizeMedium: {
      padding: "10px 22px",
    },

    sizeSmall: {
      padding: "8px 18px",
    },
  },
};