// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  server: {
    host: true, // or set to '0.0.0.0'
  },
  vite: {
    plugins: [tailwindcss()],
    // server: {
    //   allowedHosts: ["all"],
    //   hmr: {
    //     host: "html-soc-veterans-nuts.trycloudflare.com", // your ngrok URL (no https://)
    //     clientPort: 443,
    //     protocol: "wss",
    //   },
    // },
  },
});
