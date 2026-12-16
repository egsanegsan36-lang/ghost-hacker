import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The preview proxy reaches the dev server through a public host; Vite accepts it
// through __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS (set by the Base44 environment).
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    // Bind mounts on the sandbox do not always emit native file events.
    watch: { usePolling: true, interval: 400 },
  },
});
