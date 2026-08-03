import { Components, Theme } from "@mui/material/styles";

export const dialog: Components<Theme>["MuiDialog"] = {
  defaultProps: {
    fullWidth: true,
    maxWidth: "sm",
  },

  styleOverrides: {
    paper: ({ theme }) => ({
      borderRadius: 20,
      padding: theme.spacing(1),
      boxShadow: theme.shadows[8],
      backgroundImage: "none",
    }),
  },
};