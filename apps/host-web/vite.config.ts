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