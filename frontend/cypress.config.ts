import { defineConfig } from "cypress";

export default defineConfig({
  defaultCommandTimeout: 10000,
  e2e: {
    // block analytics
    blockHosts: ["www.googletagmanager.com", "www.google-analytics.com", "sentry.is.canonical.com"],
    setupNodeEvents(on, config) {
      // The map needs WebGL, which headless CI has no GPU for; fall back to software rendering
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.family === "chromium") {
          launchOptions.args.push("--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist");
        }
        return launchOptions;
      });
      on("task", {
        log(args) {
          console.log(args);

          return null;
        },
        table(message) {
          console.table(message);

          return null;
        },
      });
      return config;
    },
    baseUrl: "http://localhost:8405",
    specPattern: "cypress/e2e/**/*.{js,jsx,ts,tsx}",
    viewportHeight: 1300,
    viewportWidth: 1440,
  },
  expose: {
    password: "admin",
    email: "admin@example.com",
  },
});
