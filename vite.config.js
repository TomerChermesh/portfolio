import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Month and year of the build, shown in the footer as "last updated"
const BUILD_DATE = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "Asia/Jerusalem" });

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(BUILD_DATE),
  },
  server: {
    port: 5173
  }
});
