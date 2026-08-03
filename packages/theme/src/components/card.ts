import { Components, Theme } from "@mui/material/styles";

export const card: Components<Theme>["MuiCard"] = {
  defaultProps: {
    elevation: 0,
  },

  styleOverrides: {
    root: ({ theme }) => ({
      borderRadius: 16,
      backgroundColor: theme.palette.background.paper,
      border: `1px solid ${theme.palette.divider}`,
      boxShadow: theme.shadows[2],
      overflow: "hidden",
      transition: "all 0.25s ease",

      "&:hover": {
        boxShadow: theme.shadows[5],
        transform: "translateY(-2px)",
      },
    }),
  },
};