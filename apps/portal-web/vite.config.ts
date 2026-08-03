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