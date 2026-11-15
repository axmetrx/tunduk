import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite конфигурациясы. React плагини JSX ты иштетет.
export default defineConfig({
  plugins: [react()],
});
