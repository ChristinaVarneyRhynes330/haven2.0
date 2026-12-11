// Explicit, local-only independent pilot. The normal vite.config.js is untouched.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import { validateSupabaseConfig } from "./src/services/supabase-clients.js";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";

const abs = (path) => fileURLToPath(new URL(path, import.meta.url));
const local = (path) => abs("./src/independent/" + path);
const manifest = JSON.parse(readFileSync(abs("./package.json"), "utf8"));
const lock = JSON.parse(readFileSync(abs("./package-lock.json"), "utf8"));
const sdkVersion = "2.120.0";
if (manifest.dependencies["@supabase/supabase-js"] !== sdkVersion ||
    lock.packages?.["node_modules/@supabase/supabase-js"]?.version !== sdkVersion) {
  throw new Error("Independent pilot requires the pinned SDK and regenerated lockfile. Run npm run prepare:independent on a network-enabled development machine.");
}

const exact = {
  "@/services/entity-service": "bindings.js",
  "@/services/session-service": "bindings.js",
  "@/services/personal-export-service": "bindings.js",
  "@/services/voice-storage": "bindings.js",
  "@/lib/auth-middleware": "auth-middleware.js",
  "@/lib/error-capture": "no-platform-telemetry.js",
  "@/lib/error-capture.server": "no-platform-telemetry.server.js",
  "@/api/base44Client": "blocked-legacy.js",
  "@/components/auth/LoginPage": "PilotAuthPages.jsx",
  "@/components/auth/RegisterPage": "PilotAuthPages.jsx",
  "@/components/auth/ForgotPasswordPage": "PilotAuthPages.jsx",
  "@/components/auth/ResetPasswordPage": "PilotAuthPages.jsx",
  "@/components/auth/MfaPage": "PilotAuthPages.jsx",
  "base44:document": "no-platform-document.jsx",
};

export default defineConfig(({ mode }) => {
  // Resolve the same public configuration for the browser and SSR worker.
  // Validate at startup rather than failing inside an authenticated route.
  const env = loadEnv(mode, abs("./"), "VITE_");
  if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("HAVEN: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are required in .env.independent.local or the process environment.");
  }
  if (env.VITE_HAVEN_DEV_PROJECT_CONFIRMED !== "true") {
    throw new Error("HAVEN: set VITE_HAVEN_DEV_PROJECT_CONFIRMED=true only for a dedicated development project.");
  }
  const { url, publishableKey } = validateSupabaseConfig({
    url: env.VITE_SUPABASE_URL.trim(),
    publishableKey: env.VITE_SUPABASE_PUBLISHABLE_KEY.trim(),
  });
  return {
  envDir: abs("./"),
  define: {
    "import.meta.env.VITE_HAVEN_INDEPENDENT": JSON.stringify("true"),
    "import.meta.env.VITE_SUPABASE_URL": JSON.stringify(url),
    "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": JSON.stringify(publishableKey),
    "import.meta.env.VITE_HAVEN_DEV_PROJECT_CONFIRMED": JSON.stringify("true"),
  },
  resolve: { alias: [
    ...Object.entries(exact).map(([find, file]) => ({ find, replacement: local(file) })),
    { find: "@", replacement: abs("./src") },
  ] },
  server: { host: "127.0.0.1", port: 4178, strictPort: true },
  preview: { host: "127.0.0.1", port: 4178, strictPort: true },
  plugins: [
    {
      name: "haven-no-platform-runtime",
      enforce: "pre",
      resolveId(id) {
        if (id.startsWith("@base44/") || id.startsWith("base44:")) {
          throw new Error("Unmigrated platform import in independent pilot: " + id);
        }
      },
    },
    cloudflare({ configPath: "./wrangler.independent.jsonc", viteEnvironment: { name: "ssr" }, inspectorPort: false }),
    tanstackStart({ srcDirectory: "src", server: { entry: "./independent/server.js" } }),
    react(),
  ],
  };
});
