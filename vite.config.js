import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// When deployed to GitHub Pages the site lives at
// https://<user>.github.io/<repo-name>/ instead of the domain root, so
// asset paths need that repo-name prefix. The deploy workflow sets
// VITE_BASE_PATH to "/<repo-name>/" automatically; Netlify (and local dev)
// leave it unset and get "/" as before — no manual edits needed either way.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
  server: { port: 5173 }
});
