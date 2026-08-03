import { createTheme } from "@mui/material/styles";

import { breakpoints } from "./foundations/breakpoints";
import { palette } from "./foundations/palette";
import { shadows } from "./foundations/shadows";
import { shape } from "./foundations/shape";
import { typography } from "./foundations/typography";

import {
button,
card,
dialog,
textField,
} from "./components";

export const appTheme = createTheme({
palette,
typography,
shape,
shadows,
breakpoints,

components: {
MuiButton: button,
MuiCard: card,
MuiDialog: dialog,
MuiTextField: textField,
},
});