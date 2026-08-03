import { Components, Theme } from "@mui/material/styles";

export const textField: Components<Theme>["MuiTextField"] = {
  defaultProps: {
    variant: "outlined",
    fullWidth: true,
    size: "medium",
  },

  styleOverrides: {
    root: {
      "& .MuiOutlinedInput-root": {
        borderRadius: 12,

        "& fieldset": {
          transition: "all 0.2s ease",
        },

        "&:hover fieldset": {
          borderWidth: "2px",
        },

        "&.Mui-focused fieldset": {
          borderWidth: "2px",
        },
      },
    },
  },
};