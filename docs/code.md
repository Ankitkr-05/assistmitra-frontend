1.  palette::

*Path:
packages/theme/src/foundations/palette.ts:

*Code:
import { PaletteOptions } from "@mui/material/styles";

export const palette: PaletteOptions = {
mode: "light",

primary: {
main: "#6C4CF1",
light: "#8B72F6",
dark: "#4E32C8",
contrastText: "#FFFFFF",
},

secondary: {
main: "#4338CA",
light: "#6366F1",
dark: "#312E81",
contrastText: "#FFFFFF",
},

success: {
main: "#16A34A",
},

warning: {
main: "#F59E0B",
},

error: {
main: "#DC2626",
},

info: {
main: "#0284C7",
},

background: {
default: "#F8FAFC",
paper: "#FFFFFF",
},

text: {
primary: "#111827",
secondary: "#6B7280",
},

divider: "#E5E7EB",
};

**Explanation::
Ques: Why these colors?

Ans:
They align with your desired brand:

Royal Purple
Deep Indigo
Orange Accent (can be introduced in CTAs later)
Premium SaaS look

This palette will be referenced everywhere instead of hardcoding colors.

===========================================================

02: typography:

*Path:
packages/theme/src/foundations/typography.ts

*Code:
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

**Explanation::

Ques: Why do we need typography.ts?

Purpose:
Instead of writing this everywhere:
<Typography
fontSize="18px"
fontWeight={600}
fontFamily="Manrope"

>

we define it once.
Then everywhere in the application:

<Typography variant="h4">
automatically becomes

Font : Manrope
Size : 2rem
Weight : 600
Line Height : 1.35

This gives us:

Consistent typography
One place to change fonts
Easy branding updates
Better maintainability

Large companies never hardcode font sizes
throughout the application.

=================================================

03: shape

*Path:
packages/theme/src/foundations/shape.ts

*Code:
import type { ShapeOptions } from "@mui/material/styles";

export const shape: ShapeOptions = {
borderRadius: 12,
};

**Explanation::
Purpose

This file defines the global shape of the application.

Examples:
Button border radius
Card border radius
Dialog border radius
TextField border radius

Instead of:
sx={{
    borderRadius: 16
}}

everywhere,
we define it once.

When the design team later says:
Change border radius from 16px to 12px

we change one file only.
Path
packages/theme/src/foundations/shape.ts

===========================================================

04: breakpoints:

*Path:
packages/theme/src/foundations/breakpoints.ts

*Code:
import { BreakpointsOptions } from "@mui/material/styles";

export const breakpoints: BreakpointsOptions = {
values: {
xs: 0,
sm: 600,
md: 900,
lg: 1200,
xl: 1536,
},
};

**Explanation::
Ques 01: Why we are using breakpoint file?

Purpose
This file defines the responsive breakpoints for the entire application.

Instead of using random values like:
sx={{
  display: {
    xs: "block",
    md: "flex"
  }
}}

or
@media (min-width: 1200px)
everywhere, we define them once.

Then every application (host-web, portal-web, admin-web) uses the same responsive system.

Benefits
✅ Consistent responsive design
✅ Easy to update breakpoints later
✅ Shared across all MFE applications
✅ Corporate-standard design system

Summary:
This is where we'll define the responsive breakpoints used consistently across all applications:
Mobile
Tablet
Laptop
Desktop
Large Desktop

Ques 02: Why these values?

These are MUI's default responsive breakpoints, which are widely used and well-tested.

| Breakpoint | Width  | Target Device               |
| ---------- | ------ | --------------------------- |
| xs         | 0px    | Mobile                      |
| sm         | 600px  | Large Mobile / Small Tablet |
| md         | 900px  | Tablet                      |
| lg         | 1200px | Laptop/Desktop              |
| xl         | 1536px | Large Desktop / 2K+ Screens |

===========================================================
05: shadows:

*Path:
packages/theme/src/foundations/shadows.ts

*Code:
import { Shadows } from "@mui/material/styles";

export const shadows: Shadows = [
"none",

"0px 1px 2px rgba(15, 23, 42, 0.05)",

"0px 2px 4px rgba(15, 23, 42, 0.06)",

"0px 4px 8px rgba(15, 23, 42, 0.08)",

"0px 6px 12px rgba(15, 23, 42, 0.10)",

"0px 8px 16px rgba(15, 23, 42, 0.10)",

"0px 10px 20px rgba(15, 23, 42, 0.12)",

"0px 12px 24px rgba(15, 23, 42, 0.12)",

"0px 14px 28px rgba(15, 23, 42, 0.14)",

"0px 16px 32px rgba(15, 23, 42, 0.14)",

"0px 18px 36px rgba(15, 23, 42, 0.16)",

"0px 20px 40px rgba(15, 23, 42, 0.16)",

"0px 22px 44px rgba(15, 23, 42, 0.18)",

"0px 24px 48px rgba(15, 23, 42, 0.18)",

"0px 26px 52px rgba(15, 23, 42, 0.20)",

"0px 28px 56px rgba(15, 23, 42, 0.20)",

"0px 30px 60px rgba(15, 23, 42, 0.22)",

"0px 32px 64px rgba(15, 23, 42, 0.22)",

"0px 34px 68px rgba(15, 23, 42, 0.24)",

"0px 36px 72px rgba(15, 23, 42, 0.24)",

"0px 38px 76px rgba(15, 23, 42, 0.26)",

"0px 40px 80px rgba(15, 23, 42, 0.26)",

"0px 42px 84px rgba(15, 23, 42, 0.28)",

"0px 44px 88px rgba(15, 23, 42, 0.28)",

"0px 46px 92px rgba(15, 23, 42, 0.30)",
];

**Explanation:
Purpose:
MUI provides 25 elevation levels (0–24). By default, these shadows are quite generic and can feel heavy.

For a premium SaaS application like AssistMitra, we want:

Softer shadows
Modern card appearance
Better dialog elevation
Consistent UI across Host, Portal, and Admin

Instead of writing:

<Box
sx={{
    boxShadow: "0px 6px 18px rgba(0,0,0,.12)"
  }}

>

everywhere, we define shadows once in the theme.

Ques 02: Why 25 values?

Ans:
MUI internally maps:
<Box elevation={0} />

<Card elevation={1} />

<Paper elevation={6} />

<Dialog />

<Menu />

to the shadow array:
shadows[0]
shadows[1]
...
shadows[24]

If fewer than 25 values are provided, TypeScript will report an error because MUI expects the complete Shadows tuple.

Example Usage
<Card elevation={3}>

uses

shadows[3]
<Paper elevation={8}>

uses

shadows[8]
<Dialog>

internally uses one of these elevations, ensuring all dialogs have the same visual style.

===========================================================

01 — button.ts:

*Path:
packages/theme/src/components/button.ts

*Code:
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
transition: "all 0.25s ease",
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

**Explanation:
Purpose:
This file customizes the default behavior of every MUI Button.

Instead of writing this everywhere:
<Button
variant="contained"
disableElevation
sx={{
    borderRadius: 12,
    textTransform: "none",
    fontWeight: 600,
  }}

>

we define it once.

Benefits
Consistent buttons
No duplicate styling
Centralized branding
Easy maintenance

Ques 02: According to code,
What this controls?

Every <Button /> now automatically gets:
Rounded corners
Premium spacing
No uppercase text
No elevation
Smooth hover transition
Consistent sizing

===========================================================

02 — card.ts:

*Path:
packages/theme/src/components/card.ts

*Code:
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

**Explanation::

Purpose
Cards are used almost everywhere in AssistMitra:

Helper Cards
Booking Cards
Dashboard Widgets
Statistics
Pricing
Testimonials
Hospital Information
Senior Care Services

Rather than styling every card individually, we define a global card style.

Ques 02: According to code,
What this controls?

Ans:
Every <Card /> automatically gets:

16px border radius
White background
Soft border
Soft shadow
Hover lift animation
Premium SaaS appearance

No need to repeat these styles across the application.

===========================================================
STEP 03 — dialog.ts

*Path:
packages/theme/src/components/dialog.ts

*Code:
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

**Explanation::
Requirement
This file controls the default appearance of every MUI Dialog.

It will be used for:
Login popup (future if needed)
Booking confirmation
Delete confirmation
Profile update
Support ticket
Payment confirmation
OTP verification

Instead of repeating styling on every dialog, we'll define it once.

Ques 02: According to code,
What this gives?

Ans:
Every Dialog automatically gets:

20px border radius
Premium shadow
Full width by default
Medium width by default
Clean white background

So later you simply write:

<Dialog open={open}>

without repeating styling.

===========================================================

STEP 04 — textField.ts

*Path:
packages/theme/src/components/textField.ts

*Code:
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

**Explanation::

Requirement

TextField is one of the most frequently used components.

It will appear in:

Login
Register
Forgot Password
Booking Form
Search
Contact
Profile
Admin Forms

Rather than styling every field individually, we'll define the defaults once.

Ques 02:
What this gives

Every <TextField /> now automatically has:

Full width
Outlined variant
Medium size
12px border radius
Smooth focus animation
Consistent border styling

So instead of writing:
<TextField
  fullWidth
  variant="outlined"
  size="medium"
/>

everywhere, we can simply write:
<TextField label="Email Address" />

and it follows the design system.

===========================================================

05 — components/index.ts

*Path:
packages/theme/src/components/index.ts

*Code:
export { button } from "./button";
export { card } from "./card";
export { dialog } from "./dialog";
export { textField } from "./textField";

**Explanation::

Requirement
Right now we have:
components/
│
├── button.ts
├── card.ts
├── dialog.ts
└── textField.ts

Instead of importing each file individually inside createAppTheme.ts, we'll expose them from a single file.

This follows the Barrel Export Pattern, which is standard in large corporate projects.

Benefits:
Single import point
Cleaner imports
Easier to maintain
Easy to add new component overrides later
Path
packages/theme/src/components/index.ts
Code

===========================================================

06 — createAppTheme.ts

*Path:
packages/theme/src/index.ts

*Code:
export { appTheme } from "./createAppTheme";

*Path:
packages/theme/src/createAppTheme.ts

*Code:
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

**Explanation::

Requirement
This is the heart of the Design System.
This file combines

Palette
Typography
Shape
Breakpoints
Shadows
Component Overrides

into one MUI Theme.

Later, every application will simply use:
<ThemeProvider theme={theme}>

No application will create its own theme.
This is exactly how large organizations keep UI consistent across multiple applications.

Ques 02: According to code,
Why centralize theme creation?

Without this file, every app would do something like:
createTheme({
palette: ...,
typography: ...,
shape: ...
})

This leads to duplicated code and inconsistent themes.

Instead:
packages/theme
│
▼
theme.ts
│
▼
Host
Portal
Admin

All three applications share the exact same theme.
===========================================================

STEP 6.3.4 — apiConfig.ts

*Path:
packages/api-client/src/config/apiConfig.ts

*Code:
export interface ApiClientConfig {
baseURL: string;
timeout?: number;
withCredentials?: boolean;
}

**Explanation:

Requirement
This file centralizes all API-related configuration.

Instead of writing:
axios.create({
baseURL: import.meta.env.VITE_API_BASE_URL
});

throughout the project, we define it once.

Responsibilities:
API Base URL
Request timeout
Default headers
Future API version
Future retry configuration

Ques 02:
Why?

Ans:
Later, if our production API changes from:
https://api.assistmitra.com/api/v1
to
https://gateway.assistmitra.com/api/v2

only the environment changes,
our application code stays the same.

===========================================================

STEP 6.3.5 — client.ts

*Path:
packages/api-client/src/config/apiConfig.ts

*Code:
import axios, { AxiosInstance } from "axios";
import { ApiClientConfig } from "./config/apiConfig";

export const createApiClient = (
config: ApiClientConfig,
): AxiosInstance => {
return axios.create({
baseURL: config.baseURL,
timeout: config.timeout ?? 30000,
withCredentials: config.withCredentials ?? true,
headers: {
"Content-Type": "application/json",
Accept: "application/json",
},
});
};

**Explanation:

Requirement
This file creates the single Axios instance used by every application.

Never import Axios directly in feature code.

Avoid:
import axios from "axios";
axios.get(...);

Instead:
import { apiClient } from "@assistmitra/api-client";

Ques 02:
Why withCredentials: true?

Ans:
Our planned authentication uses:
JWT Access Token
Refresh Token
Secure HttpOnly Cookies

When the backend stores the refresh token in a secure cookie, the browser will only send it if withCredentials is enabled.

This avoids changing Axios configuration later when authentication is added.

===========================================================
For more details 0f STEP 6.3.4 and 6.3.5
check the docs/notes file
============================================================

STEP 6.3.6 — Request Interceptor

*Path:
packages/api-client/src/interceptors/requestInterceptor.ts

*Code:
import {
AxiosInstance,
InternalAxiosRequestConfig,
} from "axios";

export const setupRequestInterceptor = (
apiClient: AxiosInstance,
): void => {
apiClient.interceptors.request.use(
(
config: InternalAxiosRequestConfig,
) => {
return config;
},
(error) => {
return Promise.reject(error);
},
);
};

**Explanation::

Requirement:
This interceptor runs before every API request.

Responsibilities:
Read JWT access token from storage.
Attach Authorization: Bearer <token>.
Keep authentication logic centralized.
Avoid repeating token code in every API call.

Benefits:
One place to manage authentication headers.
Works across Host, Portal, and Admin.
Easy future migration to cookies or secure storage.

**Explanation 02:

Requirement:
Every API request should pass through a centralized place before reaching the server.

This interceptor will later handle:
Authorization Token
Request Logging
Request Tracking
Correlation IDs
Tenant IDs
Language Headers
Timezone Headers

Instead of writing:
headers: {
Authorization: token
}

inside every API call.

We configure it once.
Future Usage

Later:
Authorization: Bearer ACCESS_TOKEN

will automatically be attached here.

No feature code changes required.

===========================================================
STEP 6.3.7 — Response Interceptor

*Path:
packages/api-client/src/interceptors/responseInterceptor.ts

*Code:
import {
AxiosError,
AxiosInstance,
AxiosResponse,
} from "axios";

export const setupResponseInterceptor = (
apiClient: AxiosInstance,
): void => {
apiClient.interceptors.response.use(
(response: AxiosResponse) => {
return response;
},
(error: AxiosError) => {
return Promise.reject(error);
},
);
};

**Explanation:

Requirement:

This interceptor runs after every API response.

Responsibilities:
Handle 401 Unauthorized globally.
Clear invalid access tokens.
Prepare the architecture for future refresh-token flow.
Centralize API error handling.

Benefits:
No duplicate 401 handling.
Cleaner feature code.

Easy future implementation of automatic token refresh.

**Explanation 02::

Requirement:

Centralized handling of:
401 Unauthorized
403 Forbidden
404 Not Found
500 Internal Server Error
Network Errors
Timeout Errors

Without repeating code inside every page.

Instead of:
try {
...
} catch {
...
}
everywhere.

We handle common cases here.

Future Usage:::
When authentication is implemented:
401
↓
Refresh Token API
↓
New Access Token
↓
Retry Original Request

will happen automatically from this interceptor.
===========================================================

STEP 6.3.8 — Update client.ts

*Path:
packages/api-client/src/client.ts

*Replace existing code with:
import axios, { AxiosInstance } from "axios";

import { ApiClientConfig } from "./config/apiConfig";
import { setupRequestInterceptor } from "./interceptors/requestInterceptor";
import { setupResponseInterceptor } from "./interceptors/responseInterceptor";

export const createApiClient = (
config: ApiClientConfig,
): AxiosInstance => {
const apiClient = axios.create({
baseURL: config.baseURL,
timeout: config.timeout ?? 30000,
withCredentials:
config.withCredentials ?? true,
headers: {
"Content-Type": "application/json",
Accept: "application/json",
},
});

setupRequestInterceptor(apiClient);
setupResponseInterceptor(apiClient);

return apiClient;
};

**Explanation::

Requirement:
Now every created API client automatically gets:
Request interceptor
Response interceptor
Authorization header support
Global error handling
Future refresh-token support

**Explanation 02::

Requirement:
Every Axios instance should automatically use:
Request Interceptor
Response Interceptor

without additional setup.

Now whenever an application creates:
createApiClient(...)

it automatically gets:
Request Pipeline
Response Pipeline
Authentication Support
Future Refresh Token Support
Centralized Error Handling

===========================================================

STEP 6.3.9 — index.ts

*Path:
packages/api-client/src/index.ts

*Code:
export * from "./client";
export * from "./config/apiConfig";

**Explanation

Allows consumers to import from a single entry point:
import {
createApiClient,
} from "@assistmitra/api-client";

instead of:
import { createApiClient }
from "@assistmitra/api-client/src/client";

===========================================================

STEP 6.4.3 — Create AppProviders.tsx

*Path:
apps/host-web/src/bootstrap/AppProviders.tsx

*Code:
import type { PropsWithChildren } from "react";

export default function AppProviders({
children,
}: PropsWithChildren) {
return <>{children}</>;
}

**Note:
We're starting with a minimal implementation.

In the next steps, we'll progressively add:
Redux Provider
Theme Provider
CssBaseline
React Hot Toast
Router integration

This avoids wiring everything at once
and keeps each step easy to verify.

===========================================================

STEP 6.4.4 — Update main.tsx

*Path:
apps/host-web/src/main.tsx

*Code:

*Previous code version:
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
<StrictMode>
<App />
</StrictMode>,
)

*Updation latest code version:
Replace the Vite-generated content with:
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./App";
import AppProviders from "./providers/AppProviders";

ReactDOM.createRoot(
document.getElementById("root")!,
).render(
<React.StrictMode>
<BrowserRouter>
<AppProviders>
<App />
</AppProviders>
</BrowserRouter>
</React.StrictMode>,
);

**Explanation:

At this stage:

BrowserRouter is initialized.
AppProviders becomes the single place for application-wide providers.
main.tsx stays clean and won't need major changes as we add Redux, theming, and notifications.

===========================================================

STEP 6.4.6.1 — rootReducer.ts

*Path:
apps/host-web/src/store/rootReducer.ts

*code:
import { combineReducers } from "@reduxjs/toolkit";

export const rootReducer = combineReducers({});

**Explanation::

Requirement:
Instead of directly putting reducers inside the Redux store,
we create one centralized reducer.

Later it becomes:
combineReducers({
auth,
booking,
notification,
theme,
user,
payment,
helper,
});

without changing store.ts.

This follows enterprise architecture
and keeps the store modular.

===========================================================

STEP 6.4.6.2 — store.ts

*Path:
apps/host-web/src/store/store.ts

*Code:
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const store = configureStore({
reducer: rootReducer,
devTools: import.meta.env.DEV,
});

**Explanation::

Requirement:
Creates the application's Redux Store.

Instead of manually creating Redux stores,
Redux Toolkit's configureStore provides:

> Redux DevTools integration
> Good default middleware
> Better TypeScript support
> Simplified configuration

Ques:
Why import.meta.env.DEV?
devTools: import.meta.env.DEV,

Ans:
Enables Redux DevTools only during development.
Production users won't have Redux DevTools enabled.

This is the standard practice.

===========================================================

STEP 6.4.6.3 — index.ts

*Path:
apps/host-web/src/store/index.ts

*Code:
export * from "./store";

**Explanation::

Allows imports like:
import { store } from "@/store";

instead of:
import { store } from "@/store/store";

This keeps imports clean and
hides the internal file structure.

===========================================================

STEP 6.4.6.4 — Add Redux Provider

**Path:
apps/host-web/src/providers/AppProviders.tsx

*Code:

*Previous Code:
import type { PropsWithChildren } from "react";

export default function AppProviders({
children,
}: PropsWithChildren) {
return <>{children}</>;
}

**Update Code:
import type { PropsWithChildren } from "react";

import { Provider } from "react-redux";

import { store } from "../store";

export default function AppProviders({
children,
}: PropsWithChildren) {
return <Provider store={store}>{children}</Provider>;
}

**Explanation::

Requirement:

Wraps the entire application with Redux.

Now every page, component, and
future remote module can access
the Redux store.

Later we'll add:
Theme Provider
CssBaseline
Toast Provider
Localization Provider

inside this same component.

===========================================================

STEP 6.4.6.5 — Export Store Types

*Path:
apps/host-web/src/store/store.ts

*Code:

*Append the following code in last:
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

**Explanation:

These types provide type safety throughout the application.

Example:
const user = useSelector(
(state: RootState) => state.auth.user,
);

and
const dispatch = useDispatch<AppDispatch>();

This avoids using any and ensures
compile-time type checking.

===========================================================

STEP 6.4.3.1 — To share and test theme in Host:

*Path:
apps/host-web/src/App.tsx

*Code:
import { Button, Container, Typography } from "@mui/material";

function App() {
return (
<Container maxWidth="lg">
<Typography
variant="h2"
sx={{ mt: 8 }} >
Welcome to AssistMitra
</Typography>

      <Button
        variant="contained"
        sx={{ mt: 4 }}
      >
        Get Started
      </Button>
    </Container>

);
}

export default App;

**Explanation:

This is a verification page.
If everything is configured correctly:
Typography comes from
packages/theme

Button styles come from
packages/theme/components/button.ts

Colors come from
palette.ts

===========================================================

STEP 6.:4.3.6 — Portal-web -- (rootReducer and index):

store/rootReducer.ts::
-----------------------

*Path:
apps/portal-web/src/store/rootReducer.ts

Code:
import { combineReducers } from "@reduxjs/toolkit";
export const rootReducer = combineReducers({});

store/store.ts and Store/index.ts::
------------------

*Path:
apps/portal-web/src/store/store.ts

*Code:
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const store = configureStore({
reducer: rootReducer,
devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

*Path:
apps/portal-web/src/store/index.ts

export * from "./store";

===========================================================

STEP 6.4.3.7 — Create AppProviders

*Path:
apps/portal-web/src/providers/AppProviders.tsx

*Code:
import type { PropsWithChildren } from "react";

import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { Provider } from "react-redux";

import { appTheme } from "@assistmitra/theme";

import { store } from "../store";

export default function AppProviders({
children,
}: PropsWithChildren) {
return (
<Provider store={store}>
<ThemeProvider theme={appTheme}>
<CssBaseline />
{children}
</ThemeProvider>
</Provider>
);
}

**Explanation:
Requirement

Portal must use the same providers as Host:

Redux
Theme
CssBaseline

This ensures visual consistency and
shared state architecture.

===========================================================
STEP 6.4.3.8 — Update App.tsx

*Path:
apps/portal-web/src/App.tsx

*Code:
import Typography from "@mui/material/Typography";

export default function App() {
return (
<Typography variant="h4">
Portal Application
</Typography>
);
}

===========================================================

STEP 6.4.3.9 — Update main.tsx

*Path:
apps/portal-web/src/main.tsx

*Code:
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import AppProviders from "./providers/AppProviders";

ReactDOM.createRoot(document.getElementById("root")!).render(
<React.StrictMode>
<AppProviders>
<App />
</AppProviders>
</React.StrictMode>,
);
Expected Result

===========================================================

STEP 7.2.1.1 — Configure Host:

Path:
apps/host-web/vite.config.ts

Update Below Code:
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
plugins: [
react(),

    federation({
      name: "assistmitra-host",

      remotes: {
        portal: "http://localhost:5001/assets/remoteEntry.js",
        admin: "http://localhost:5002/assets/remoteEntry.js",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
      },
    }),

],

server: {
port: 5000,
},

preview: {
port: 5000,
},
});

===========================================================

STEP 7.2.2 — Configure Portal Remote:

Path:
apps/portal-web/vite.config.ts

Update Below Code:
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
plugins: [
react(),

    federation({
      name: "assistmitra-portal",

      filename: "remoteEntry.js",

      exposes: {
        "./App": "./src/App.tsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
      },
    }),

],

server: {
port: 5001,
},

preview: {
port: 5001,
},
});

===========================================================

STEP 7.2.3 — Configure Admin Remote:

Path:
apps/admin-web/vite.config.ts

Update Below Code:
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig({
plugins: [
react(),

    federation({
      name: "assistmitra-admin",

      filename: "remoteEntry.js",

      exposes: {
        "./App": "./src/App.tsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
      },
    }),

],

server: {
port: 5002,
},

preview: {
port: 5002,
},
});

===========================================================

STEP 7.3.1: Configure Shared Dependencies in host:

Path:
apps/host-web/vite.config.ts

Update Below Code:
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

// https://vite.dev/config/
export default defineConfig({
plugins: [
react(),

    federation({
      name: 'assist-host',

      remotes: {
        portal: 'http://localhost:5001/assets/remoteEntry.js',
        admin: 'http://localhost:5002/assets/remoteEntry.js'
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        'react-dom': {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        "@mui/material": {
          singleton: true
        },

        "@emotion/react": {
          singleton: true
        },

         "@emotion/styled": {
          singleton: true
        },

         "@reduxjs/toolkit": {
          singleton: true
        },

         "react-redux": {
          singleton: true
        },

        "react-router-dom": {
          singleton: true
        },

        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },
      }
    })

],

server: {
port: 5000
},

preview: {
port: 5000
}
})

===========================================================
STEP 7.3.2: Configure Shared Dependencies in portal:

Host:

Path:
apps/portal-web/vite.config.ts

Update Below Code:
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
plugins: [
react(),

      federation({
      name: "assist-portal",

      filename: "remoteEntry.js",

      exposes: {
        "./Portal": "./src/App.tsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },
      },
    }),

],

server: {
'port': 5001
},

preview: {
'port': 5001
}
})

===========================================================

STEP 7.3.3: Configure Shared Dependencies in admin:

Host:

Path:
apps/admin-web/vite.config.ts

Update Below Code:
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
plugins: [
react(),

     federation({
      name: "assist-admin",

      filename: "remoteEntry.js",

      exposes: {
        "./Admin": "./src/App.tsx",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },
      },
    })

],

server: {
port: 5002
},

preview: {
port: 5002
}

})

===========================================================

STEP 7.5.1: Update routes inside host-web:

Create:
host-web
└── src
└── routes
├── AppRouter.tsx
└── index.ts

AppRouter.tsx

Code:
import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { PortalApp, AdminApp } from "../mfe/remoteApps";

export default function AppRouter() {
return (
<BrowserRouter>
<Suspense fallback={<div>Loading...</div>}>
<Routes>
<Route
path="/"
element={<h1>AssistMitra Host</h1>}
/>

          <Route
            path="/portal/*"
            element={<PortalApp />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>

);
}

===========================================================

04 :
Recommendation for enterprise env and host vite.config setup::

Update your Host vite.config.ts

Path:

Code:

Instead of:
import { defineConfig } from "vite";

use:
import { defineConfig, loadEnv } from "vite";

Then wrap config:
export default defineConfig(({ mode }) => {
const env = loadEnv(mode, process.cwd(), "");

return {
plugins: [
react(),

      federation({
        name: "assist-host",

        remotes: {
          "assist-portal": env.VITE_PORTAL_REMOTE,
          "assist-admin": env.VITE_ADMIN_REMOTE,
        },

        shared: {
          // ...
        },
      }),
    ],

    server: {
      port: 5000,
    },

    preview: {
      port: 5000,
    },

    build: {
      target: "esnext",
      minify: false,
    },

};
});

===========================================================

STEP 7.5.2.1 — Remote Portal Routing:

Path : portal-web/src/routes/AppRouter.tsx

Code :
import { Routes, Route } from "react-router-dom";

export default function AppRouter() {
return (
<Routes>
<Route
index
element={<h1>Portal Home</h1>}
/>

      <Route
        path="dashboard"
        element={<h1>Portal Dashboard</h1>}
      />

      <Route
        path="profile"
        element={<h1>Portal Profile</h1>}
      />

      <Route
        path="booking"
        element={<h1>Portal Booking</h1>}
      />
    </Routes>

);
}

===========================================================

STEP 7.5.2.2 — Remote Admin Routing:

Path : admin-web/src/routes/AppRouter.tsx

Using (implicit return)

Code:

import { Routes, Route } from "react-router-dom";

const AppRouter = () => (
<Routes>
<Route
index
element={<h1>Admin Dashboard</h1>}
/>

    <Route
      path="users"
      element={<h1>Admin Users</h1>}
    />

    <Route
      path="roles"
      element={<h1>Portal Roles</h1>}
    />

    <Route
      path="settings"
      element={<h1>Admin Settings</h1>}
    />

    <Route
      path="result"
      element={<h1>Admin Result</h1>}
    />

  </Routes>
);

export default AppRouter;

===========================================================
Solutions: To Run Host and standalone Applications independently:

STEP 1: Update Portal main.tsx

Path:
apps/portal-web/src/main.tsx

From:
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import AppProviders from "./providers/AppProviders";

ReactDOM.createRoot(document.getElementById("root")!).render(
<React.StrictMode>
<AppProviders>
<App />
</AppProviders>
</React.StrictMode>,
);

Update/Add::
import { BrowserRouter } from "react-router-dom";

<AppProviders>
  <BrowserRouter>
    <App />
  </BrowserRouter>
</AppProviders>,

===========================================================

Phase 7.6.1 — Passing Data from Host to Remote using Props

STEP 7.6.1.1 — Create a shared type

Path: packages/types/src/mfe.ts

Code:
export interface UserInfo {
id: string;
name: string;
email: string;
}

export interface RemoteAppProps {
user: UserInfo;
}

===========================================================

STEP 7.6.1.2 - Update Portal Remote

Path: apps/portal-web/src/mfe/RemoteApp.tsx

Update Code::

- From (Old Code):

---

import App from "../App";

const RemoteApp = () => {
return <App />;
};

export default RemoteApp;

** To (Updated Code):
----------------------

import App from "../App";

import type { RemoteAppProps } from "@assistmitra/types";

const RemoteApp = ({ user }: RemoteAppProps) => {
console.log("Portal User", user);

return <App />;
};

export default RemoteApp;

===========================================================

STEP 7.6.1.3 - Update Admin Remote

Path:
apps/admin-web/src/mfe/RemoteApp.tsx

Update Code:

- From (old code):

---

import App from "../App";

const RemoteApp = () => {
return <App />;
};

export default RemoteApp;

**To (Updated Code:):
----------------------

import App from "../App";

import type { RemoteAppProps } from "@assistmitra/types";

const RemoteApp = ({ user }: RemoteAppProps) => {
console.log("Admin User", user);

return <App />;
};

export default RemoteApp;

===========================================================

STEP 7.6.1.4 - Update Host Routing

Path: apps/host-web/src/routes/AppRouter.tsx

Updated Code:

- From (Old Code) :

---

import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { PortalApp, AdminApp } from "../mfe/remoteApps";

export default function AppRouter() {
return (
<BrowserRouter>
<Suspense fallback={<div>Loading...</div>}>
<Routes>
<Route
path="/"
element={<h1>AssistMitra Host</h1>}
/>

          <Route
            path="/portal/*"
            element={<PortalApp />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>

);
}

** To (Updated Code):
-----------------------

import { Suspense } from "react";
import {
BrowserRouter,
Route,
Routes,
} from "react-router-dom";

import {
AdminApp,
PortalApp,
} from "../mfe/remoteApps";

const currentUser = {
id: "1",
name: "Ankit Kumar",
email: "ankit@assistmitra.com",
};

const AppRouter = () => {
return (
<BrowserRouter>
<Suspense fallback={<div>Loading...</div>}>
<Routes>
<Route
path="/"
element={<h1>AssistMitra Host</h1>}
/>

          <Route
            path="/portal/*"
            element={<PortalApp user={currentUser} />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp user={currentUser} />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>

);
};

export default AppRouter;

===========================================================

# TYPESCRIPT TYPE ERROR FOR USER:

Updated Code

From:
declare module "assist-portal/PortalApp" {
import { ComponentType } from "react";

const PortalApp: ComponentType;

export default PortalApp;
}

declare module "assist-admin/AdminApp" {
import { ComponentType } from "react";

const AdminApp: ComponentType;

export default AdminApp;
}

To:
declare module "assist-portal/PortalApp" {
import { ComponentType } from "react";
import type { RemoteAppProps } from "@assistmitra/types";

const PortalApp: ComponentType<RemoteAppProps>;

export default PortalApp;
}

declare module "assist-admin/AdminApp" {
import { ComponentType } from "react";
import type { RemoteAppProps } from "@assistmitra/types";

const AdminApp: ComponentType<RemoteAppProps>;

export default AdminApp;
}

===========================================================

STEP 7.6.2.6 — Create authSlice inside Packages

#Path:
packages/
└── store/
└── src/
└── slices/
└── authSlice.ts

#Code:
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
id: string;
name: string;
email: string;
}

interface AuthState {
isAuthenticated: boolean;
user: User | null;
}

const initialState: AuthState = {
isAuthenticated: false,
user: null,
};

const authSlice = createSlice({
name: "auth",

initialState,

reducers: {
loginSuccess: (
state,
action: PayloadAction<User>,
) => {
state.isAuthenticated = true;
state.user = action.payload;
},

    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },

},
});

export const {
loginSuccess,
logout,
} = authSlice.actions;

export default authSlice.reducer;

##Explanations::

*Requirement

This slice manages authentication for the entire platform.

Later it will store:

JWT login status
Logged-in user
Logout
Refresh token status

Every application (Host, Portal, Admin) will use this same business logic.

===========================================================

STEP 7.6.2.7 — Create appSlice inside Packages

#Path:
packages/
└── store/
└── src/
└── slices/
└── appSlice.ts

#Code:
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ThemeMode = "light" | "dark";

interface AppState {
themeMode: ThemeMode;
}

const initialState: AppState = {
themeMode: "light",
};

const appSlice = createSlice({
name: "app",

initialState,

reducers: {
setThemeMode: (
state,
action: PayloadAction<ThemeMode>,
) => {
state.themeMode = action.payload;
},
},
});

export const {
setThemeMode,
} = appSlice.actions;

export default appSlice.reducer;

##Explanations::

*Requirement:

This slice contains application-wide settings.

Today:
Theme Mode

Later it can also hold:
Language
Timezone
Feature Flags
Sidebar State
Layout Preferences

Keeping these in one shared slice ensures
all applications follow the same behavior.

===========================================================

STEP 7.6.2.8 — Create slices/index.ts

#Path: packages/store/src/slices/index.ts

#Code:
export { default as authReducer } from "./authSlice";
export * from "./authSlice";

export { default as appReducer } from "./appSlice";
export * from "./appSlice";

##Explanations::

*Requirement:

This file provides a single export point for all Redux slices. Instead of importing every slice individually throughout the package, everything is re-exported from one place.

===========================================================

STEP 7.6.2.9 — Create rootReducer.ts

#Path: packages/store/src/rootReducer.ts

#Code:
import { combineReducers } from "@reduxjs/toolkit";

import {
appReducer,
authReducer,
} from "./slices";

export const rootReducer = combineReducers({
auth: authReducer,
app: appReducer,
});

##Explanations::

*Requirement:

This combines all shared reducers into one root reducer. Every application (Host, Portal, Admin) will use this same reducer configuration.

===========================================================

STEP 7.6.2.10 — Create shared store.ts

#Path: packages/store/src/store.ts

#Code:
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const createStore = () =>
configureStore({
reducer: rootReducer,
devTools: import.meta.env.DEV,
});

export type AppStore = ReturnType<typeof createStore>;

export type RootState = ReturnType<
AppStore["getState"]

> ;

export type AppDispatch = AppStore["dispatch"];

##Explanations:

*Requirement

Notice we're exporting createStore(), not a singleton store.

This is the preferred enterprise approach because:
*Every application (Host, Portal, Admin) creates its own store instance.
*All applications share the same reducers and business logic.
*There is no accidental shared mutable runtime state between MFEs.
*It supports SSR and testing more cleanly.

===========================================================

STEP 7.6.2.12 — Update Host Store

Path:
apps/
└── host-web/
└── src/
└── store/
├── store.ts
└── index.ts

Update store.ts Code

Replace the complete file

From:
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const store = configureStore({
reducer: rootReducer,
devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

To:
import { createStore } from "@assistmitra/store";

export const store = createStore();

===========================================================

STEP 7.6.2.13 — Update Portal Store

Path:
apps/
└── portal-web/
└── src/
└── store/
├── store.ts
└── index.ts

# i. Update store.ts:

From:
import { configureStore } from "@reduxjs/toolkit";

import { rootReducer } from "./rootReducer";

export const store = configureStore({
reducer: rootReducer,
devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

To:
import { createStore } from "@assistmitra/store";

export
const store = createStore();
===========================================================

STEP 7.6.2.14 — Update Admin Store

Path:
apps/
└── admin-web/
└── src/
└── store/
├── store.ts
└── index.ts

# i. Update store.ts

From:
import { createStore } from "@assistmitra/store";

export const store = createStore();

To:
import { createStore } from "@assistmitra/store";

export const store = createStore();

===========================================================

STEP 7.6.3.6.1 — Emit Event from Host

Path:
apps/host-web/src/routes/AppRouter.tsx

Updated Code:

From:
import { Suspense } from "react";
import {
BrowserRouter,
Route,
Routes,
} from "react-router-dom";

import {
AdminApp,
PortalApp,
} from "../mfe/remoteApps";

const currentUser = {
id: "1",
name: "Ankit Kumar",
email: "ankit@assistmitra.com",
};

const AppRouter = () => {
return (
<BrowserRouter>
<Suspense fallback={<div>Loading...</div>}>
<Routes>
<Route
path="/"
element={<h1>AssistMitra Host</h1>}
/>

          <Route
            path="/portal/*"
            element={<PortalApp user={currentUser} />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp user={currentUser} />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>

);
};

export default AppRouter;

To:
import { Suspense, useEffect } from "react";
import {
BrowserRouter,
Route,
Routes,
} from "react-router-dom";

import {
AdminApp,
PortalApp,
} from "../mfe/remoteApps";

import {
APP_EVENTS,
emit,
} from "@assistmitra/app-events";

const AppRouter = () => {

const currentUser = {
id: "1",
name: "Ankit Kumar",
email: "ankit@assistmitra.com",
};

useEffect(() => {
emit(APP_EVENTS.USER_UPDATED, currentUser);
}, []);

return (
<BrowserRouter>
<Suspense fallback={<div>Loading...</div>}>
<Routes>
<Route
path="/"
element={<h1>AssistMitra Host</h1>}
/>

          <Route
            path="/portal/*"
            element={<PortalApp user={currentUser} />}
          />

          <Route
            path="/admin/*"
            element={<AdminApp user={currentUser} />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>

);
};

export default AppRouter;

Requirement:
Host becomes the owner of the authenticated user.

Instead of Portal/Admin fetching it separately,
Host shares it.

Exactly how enterprise dashboards work.

===========================================================

STEP 7.6.3.6.2 — Update Portal Router

Path:
apps/portal-web/src/routes/AppRouter.tsx

Update Code:

From:
import { Routes, Route } from "react-router-dom";

const AppRouter = () => {
return (
<Routes>
<Route
index
element={<h1>Portal Home</h1>}
/>

      <Route
        path="dashboard"
        element={<h1>Portal Dashboard</h1>}
      />

      <Route
        path="profile"
        element={<h1>Portal Profile</h1>}
      />

      <Route
        path="booking"
        element={<h1>Portal Booking</h1>}
      />
    </Routes>

);
};

export default AppRouter;

To:
import {
BrowserRouter,
Route,
Routes,
} from "react-router-dom";

import ProfilePage from "../pages/ProfilePage";

const AppRouter = () => {
return (
<Routes>
<Route
path="/"
element={<ProfilePage />}
/>

      <Route
        path="/profile"
        element={<ProfilePage />}
      />
    </Routes>

);
};

export default AppRouter;

Note: Since your remote is rendered inside the Host's <BrowserRouter>, do not add another <BrowserRouter> here.

Keep only <Routes> and <Route>.

===========================================================

STEP 7.6.3.6.4 — Update Admin Router

#Path:
apps/admin-web/src/routes/AppRouter.tsx

#Update Code:

From:
import { Routes, Route } from "react-router-dom";

const AppRouter = () => (
<Routes>
<Route
index
element={<h1>Admin Dashboard</h1>}
/>

    <Route
      path="users"
      element={<h1>Admin Users</h1>}
    />

    <Route
      path="roles"
      element={<h1>Portal Roles</h1>}
    />

    <Route
      path="settings"
      element={<h1>Admin Settings</h1>}
    />

    <Route
      path="result"
      element={<h1>Admin Result</h1>}
    />

  </Routes>
);

export default AppRouter;

To:
import {
Route,
Routes,
} from "react-router-dom";

import UsersPage from "../pages/UsersPage";

const AppRouter = () => {
return (
<Routes>
<Route
path="/"
element={<UsersPage />}
/>

      <Route
        path="/users"
        element={<UsersPage />}
      />
    </Routes>

);
};

export default AppRouter;

===========================================================

# Resolve the Issue for User Login Details:

Step 2 - Update portal-web RemoteApp:

Path:
apps/portal-web/src/mfe/RemoteApp.tsx

Update Code:

From:
import App from "../App";

import type { RemoteAppProps } from "@assistmitra/types";

const RemoteApp = ({ user }: RemoteAppProps) => {
console.log("Portal User", user);

return <App />;
};

export default RemoteApp;

To:
import type { RemoteAppProps } from "@assistmitra/types";

import App from "../App";

const RemoteApp = ({ user }: RemoteAppProps) => {
return <App user={user} />;
};

export default RemoteApp;

===========================================================

Step 3 - Update portal-web App.tsx

Path:
apps/portal-web/src/App.tsx

Replace everything and update.

Update Code:

From:
import { AppRouter } from "./routes";

const App = () => {
return <AppRouter />;
};

export default App;

To:

import type { RemoteAppProps } from "@assistmitra/types";

import { AppRouter } from "./routes";

const App = ({ user }: RemoteAppProps) => {
return <AppRouter user={user} />;
};

export default App;

===========================================================

Step 4 - Update portal-web AppRouter

Path:
apps/portal-web/src/routes/AppRouter.tsx

Code:

From:
import {
BrowserRouter,
Route,
Routes,
} from "react-router-dom";

import ProfilePage from "../pages/ProfilePage";

const AppRouter = () => {
return (
<Routes>
<Route
path="/"
element={<ProfilePage />}
/>

      <Route
        path="/profile"
        element={<ProfilePage />}
      />
    </Routes>

);
};

export default AppRouter;

To:
------

import type { RemoteAppProps } from "@assistmitra/types";
import {
Route,
Routes,
} from "react-router-dom";

import ProfilePage from "../pages/ProfilePage";
import HomePage from "../pages/HomePage";

const AppRouter = ({ user }: RemoteAppProps) => {
return (
<Routes>
<Route
path="/"
element={<ProfilePage user={user} />}
/>

      <Route
        path="/profile"
        element={<ProfilePage user={user} />}
      />

      <Route
        path="/home"
        element={<HomePage />}
      />
    </Routes>

);
};

export default AppRouter;

===========================================================

Step 5 - Update portal-web ProfilePage

#Path:
apps/portal-web/src/pages/ProfilePage.tsx

#Update Code:

From:
---------

import { useEffect, useState } from "react";

import {
APP_EVENTS,
subscribe,
} from "@assistmitra/app-events";

interface User {
id: string;
name: string;
email: string;
}

const ProfilePage = () => {
const [user, setUser] = useState<User | null>(null);

useEffect(() => {
const unsubscribe = subscribe<User>(
APP_EVENTS.USER_UPDATED,
(payload) => {
setUser(payload);
},
);

    return unsubscribe;

}, []);

return (
<>
<h1>Portal Profile</h1>

      {user ? (
        <>
          <p>ID : {user.id}</p>
          <p>Name : {user.name}</p>
          <p>Email : {user.email}</p>
        </>
      ) : (
        <p>No user received.</p>
      )}
    </>

);
};

export default ProfilePage;

To:
---------

import { useEffect, useState } from "react";

import type {
RemoteAppProps,
UserInfo,
} from "@assistmitra/types";

import {
APP_EVENTS,
subscribe,
} from "@assistmitra/app-events";

const ProfilePage = ({
user: initialUser,
}: RemoteAppProps) => {
const [user, setUser] = useState<UserInfo | undefined>(
initialUser,
);

useEffect(() => {
const unsubscribe = subscribe<UserInfo>(
APP_EVENTS.USER_UPDATED,
(payload) => {
setUser(payload);
},
);

    return unsubscribe;

}, []);

return (
<>
<h1>Portal Profile</h1>

      {user ? (
        <>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </>
      ) : (
        <p>No user received.</p>
      )}
    </>

);
};

export default ProfilePage;

===========================================================

Step 6 - Update portal-web HomePage

#Path:
apps/portal-web/src/pages/HomePage.tsx

#Code:
const HomePage = () => {
return <h1>Portal Home</h1>;
};

export default HomePage;

===========================================================

STEP 7.6.3.6.5 — Update Admin RemoteApp

#Path:
apps/admin-web/src/mfe/RemoteApp.tsx

#Updated Code:

From:
--------

import App from "../App";

import type { RemoteAppProps } from "@assistmitra/types";

const RemoteApp = ({ user }: RemoteAppProps) => {
console.log("Admin User", user);

return <App />;
};

export default RemoteApp;

To:
------

import type { RemoteAppProps } from "@assistmitra/types";

import App from "../App";

const RemoteApp = ({ user }: RemoteAppProps) => {
return <App user={user} />;
};

export default RemoteApp;

======================================================

STEP 7.6.3.6.6 — Update Admin App

#Path:
apps/admin-web/src/App.tsx

#Code:

From:
import { AppRouter } from "./routes";

const App = () => <AppRouter />;

export default App;

To:
-------

import type { RemoteAppProps } from "@assistmitra/types";

import { AppRouter } from "./routes";

const App = ({ user }: RemoteAppProps) => {
return <AppRouter user={user} />;
};

export default App;

===========================================================

STEP 7.6.3.6.7 — Update Admin AppRouter

#Path:
apps/admin-web/src/routes/AppRouter.tsx

#Code:

From:
-------

import {
Route,
Routes,
} from "react-router-dom";

import UsersPage from "../pages/UsersPage";

const AppRouter = () => {
return (
<Routes>
<Route
path="/"
element={<UsersPage />}
/>

      <Route
        path="/users"
        element={<UsersPage />}
      />
    </Routes>

);
};

export default AppRouter;

To:
-------

import type { RemoteAppProps } from "@assistmitra/types";
import {
Route,
Routes,
} from "react-router-dom";

import DashboardPage from "../pages/DashboardPage";
import UsersPage from "../pages/UsersPage";

const AppRouter = ({ user }: RemoteAppProps) => {
return (
<Routes>
<Route
path="/"
element={<DashboardPage user={user} />}
/>

      <Route
        path="/users"
        element={<UsersPage />}
      />

      <Route
        path="/roles"
        element={<h1>Roles</h1>}
      />
    </Routes>

);
};

export default AppRouter;

===========================================================

STEP 7.6.3.6.8.1 — Update Admin Dashboard

From:
-------

import { useEffect, useState } from "react";

import {
APP_EVENTS,
subscribe,
} from "@assistmitra/app-events";

interface User {
id: string;
name: string;
email: string;
}

const UsersPage = () => {
const [user, setUser] = useState<User | null>(null);

useEffect(() => {
const unsubscribe = subscribe<User>(
APP_EVENTS.USER_UPDATED,
(payload) => {
setUser(payload);
},
);

    return unsubscribe;

}, []);

return (
<>
<h1>Admin Users</h1>

      {user ? (
        <>
          <p>ID : {user.id}</p>
          <p>Name : {user.name}</p>
          <p>Email : {user.email}</p>
        </>
      ) : (
        <p>No user received.</p>
      )}
    </>

);
};

export default UsersPage;

To:
-------

import { useEffect, useState } from "react";

import type {
RemoteAppProps,
UserInfo,
} from "@assistmitra/types";

import {
APP_EVENTS,
subscribe,
} from "@assistmitra/app-events";

const DashboardPage = ({
user: initialUser,
}: RemoteAppProps) => {
const [user, setUser] = useState<UserInfo | undefined>(
initialUser,
);

useEffect(() => {
const unsubscribe = subscribe<UserInfo>(
APP_EVENTS.USER_UPDATED,
(payload) => {
setUser(payload);
},
);

    return unsubscribe;

}, []);

return (
<>
<h1>Admin Dashboard</h1>

      {user ? (
        <>
          <p>{user.name}</p>

          <p>{user.email}</p>
        </>
      ) : (
        <p>No user received.</p>
      )}
    </>

);
};

export default DashboardPage;

===========================================================

STEP 7.6.3.6.8.2 — Update Admin UsersPage

Create:
apps/admin-web/src/pages/UsersPage.tsx

const UsersPage = () => {
return <h1>Users Page</h1>;
};

export default UsersPage;

Later, this page will display the users table fetched from the backend.

===========================================================

STEP 7.8.2.4 — Update Host vite.config.ts

Path:
apps/host-web/vite.config.ts

Updated Code:

From:
---------

import { defineConfig, loadEnv } from "vite";import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
const env = loadEnv(mode, process.cwd(), "");

return{
plugins: [
react(),

    federation({
      name: 'assist-host',

      remotes: {
        "assist-portal": {
          type: "module",
          name: "assist-portal",
          entry: env.VITE_PORTAL_REMOTE,
        },

        "assist-admin": {
          type: "module",
          name: "assist-admin",
          entry: env.VITE_ADMIN_REMOTE,
        },
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        'react-dom': {
          singleton: true,
          requiredVersion: "^19.0.0"
        },

        "@mui/material": {
          singleton: true
        },

        "@emotion/react": {
          singleton: true
        },

         "@emotion/styled": {
          singleton: true
        },

         "@reduxjs/toolkit": {
          singleton: true
        },

         "react-redux": {
          singleton: true
        },

        "react-router-dom": {
          singleton: true
        },

        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },

        "@assistmitra/store": {
          singleton: true,
        },
      }
    })

],

server: {
port: 5000,
strictPort: true,
cors: true,
},

preview: {
port: 5000,
strictPort: true,
cors: true,
},

build: {
target: "esnext",
minify: false
},
}
})

To:
-----------

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => {
const env = loadEnv(mode, process.cwd(), "");

if (!env.VITE_PORTAL_REMOTE || !env.VITE_ADMIN_REMOTE) {
throw new Error("Missing VITE_PORTAL_REMOTE or VITE_ADMIN_REMOTE");
}

return {
base: mode === "production" ? "./" : "/",

    plugins: [
      react(),
      federation({
        name: "assist-host",

        remotes: {
          "assist-portal": {
            type: "module",
            name: "assist-portal",
            entry: env.VITE_PORTAL_REMOTE,
          },
          "assist-admin": {
            type: "module",
            name: "assist-admin",
            entry: env.VITE_ADMIN_REMOTE,
          },
        },

        shared: {
          react: {
            singleton: true,
            requiredVersion: "^19.0.0",
          },
          "react-dom": {
            singleton: true,
            requiredVersion: "^19.0.0",
          },
          "@mui/material": {
            singleton: true,
          },
          "@emotion/react": {
            singleton: true,
          },
          "@emotion/styled": {
            singleton: true,
          },
          "@reduxjs/toolkit": {
            singleton: true,
          },
          "react-redux": {
            singleton: true,
          },
          "react-router-dom": {
            singleton: true,
          },
          "@assistmitra/theme": {
            singleton: true,
          },
          "@assistmitra/ui": {
            singleton: true,
          },
          "@assistmitra/api-client": {
            singleton: true,
          },
          "@assistmitra/constants": {
            singleton: true,
          },
          "@assistmitra/utils": {
            singleton: true,
          },
          "@assistmitra/types": {
            singleton: true,
          },
          "@assistmitra/config": {
            singleton: true,
          },
          "@assistmitra/hooks": {
            singleton: true,
          },
          "@assistmitra/store": {
            singleton: true,
          },
          "@assistmitra/app-events": {
            singleton: true,
          },
        },
      }),
    ],

    server: {
      port: 5000,
      strictPort: true,
      cors: true,
    },

    preview: {
      port: 5000,
      strictPort: true,
    },

    build: {
      target: "esnext",
      minify: false,
      modulePreload: false,
      cssCodeSplit: false,
    },

};
});

*Requirement:

1.loadEnv() is the correct Vite way inside vite.config.ts.

2.base: "./" makes production assets portable for CDN/subpath deployment.

3.shared keeps singleton libraries aligned.

4.strictPort avoids random port changes.

===========================================================

STEP 7.8.2.5 — Update Portal vite.config.ts

Path:
apps/portal-web/vite.config.ts

Updated Code:

From:
---------

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
plugins: [
react(),

      federation({
      name: "assist-portal",

      filename: "remoteEntry.js",

      exposes: {
        "./PortalApp": "./src/mfe/index.ts",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },

        "@assistmitra/store": {
          singleton: true,
        },
      },
    }),

],

server: {
'port': 5001,
strictPort: true,
cors: true,
},

preview: {
'port': 5001,
strictPort: true,
cors: true,
},

build: {
target: "esnext",
minify: false,
},
})

To:
---------

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => ({
base: mode === "production" ? "./" : "/",

plugins: [
react(),
federation({
name: "assist-portal",

      filename: "remoteEntry.js",

      exposes: {
        "./PortalApp": "./src/mfe/index.ts",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },
        "@mui/material": {
          singleton: true,
        },
        "@emotion/react": {
          singleton: true,
        },
        "@emotion/styled": {
          singleton: true,
        },
        "@reduxjs/toolkit": {
          singleton: true,
        },
        "react-redux": {
          singleton: true,
        },
        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },
        "@assistmitra/ui": {
          singleton: true,
        },
        "@assistmitra/api-client": {
          singleton: true,
        },
        "@assistmitra/constants": {
          singleton: true,
        },
        "@assistmitra/utils": {
          singleton: true,
        },
        "@assistmitra/types": {
          singleton: true,
        },
        "@assistmitra/config": {
          singleton: true,
        },
        "@assistmitra/hooks": {
          singleton: true,
        },
        "@assistmitra/store": {
          singleton: true,
        },
        "@assistmitra/app-events": {
          singleton: true,
        },
      },
    }),

],

server: {
port: 5001,
strictPort: true,
cors: true,
},

preview: {
port: 5001,
strictPort: true,
},

build: {
target: "esnext",
minify: false,
modulePreload: false,
cssCodeSplit: false,
},
}));

===========================================================

STEP 7.8.2.6 — Update Admin vite.config.ts

Path:
apps/admin-web/vite.config.ts

Updated Code:

From:
---------

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { federation } from "@module-federation/vite";

// https://vite.dev/config/
export default defineConfig({
plugins: [
react(),

     federation({
      name: "assist-admin",

      filename: "remoteEntry.js",

      exposes: {
        "./AdminApp": "./src/mfe/index.ts",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },

        "@mui/material": {
          singleton: true,
        },

        "@emotion/react": {
          singleton: true,
        },

        "@emotion/styled": {
          singleton: true,
        },

        "@reduxjs/toolkit": {
          singleton: true,
        },

        "react-redux": {
          singleton: true,
        },

        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },

        "@assistmitra/ui": {
          singleton: true,
        },

        "@assistmitra/api-client": {
          singleton: true,
        },

        "@assistmitra/constants": {
          singleton: true,
        },

        "@assistmitra/utils": {
          singleton: true,
        },

        "@assistmitra/types": {
          singleton: true,
        },

        "@assistmitra/config": {
          singleton: true,
        },

        "@assistmitra/hooks": {
          singleton: true,
        },
        "@assistmitra/store": {
          singleton: true,
        },
      },
    })

],

server: {
port: 5002,
strictPort: true,
cors: true,
},

preview: {
port: 5002,
strictPort: true,
cors: true,
},

build: {
target: "esnext",
minify: false,
},

})

To:
---------

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";

export default defineConfig(({ mode }) => ({
base: mode === "production" ? "./" : "/",

plugins: [
react(),
federation({
name: "assist-admin",

      filename: "remoteEntry.js",

      exposes: {
        "./AdminApp": "./src/mfe/index.ts",
      },

      shared: {
        react: {
          singleton: true,
          requiredVersion: "^19.0.0",
        },
        "react-dom": {
          singleton: true,
          requiredVersion: "^19.0.0",
        },
        "@mui/material": {
          singleton: true,
        },
        "@emotion/react": {
          singleton: true,
        },
        "@emotion/styled": {
          singleton: true,
        },
        "@reduxjs/toolkit": {
          singleton: true,
        },
        "react-redux": {
          singleton: true,
        },
        "react-router-dom": {
          singleton: true,
        },
        "@assistmitra/theme": {
          singleton: true,
        },
        "@assistmitra/ui": {
          singleton: true,
        },
        "@assistmitra/api-client": {
          singleton: true,
        },
        "@assistmitra/constants": {
          singleton: true,
        },
        "@assistmitra/utils": {
          singleton: true,
        },
        "@assistmitra/types": {
          singleton: true,
        },
        "@assistmitra/config": {
          singleton: true,
        },
        "@assistmitra/hooks": {
          singleton: true,
        },
        "@assistmitra/store": {
          singleton: true,
        },
        "@assistmitra/app-events": {
          singleton: true,
        },
      },
    }),

],

server: {
port: 5002,
strictPort: true,
cors: true,
},

preview: {
port: 5002,
strictPort: true,
},

build: {
target: "esnext",
minify: false,
modulePreload: false,
cssCodeSplit: false,
},
}));

===========================================================
