import fs from "node:fs";
import { defineConfig, devices } from "@playwright/test";

const chromeExecutable = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const launchOptions = fs.existsSync(chromeExecutable)
  ? {
      executablePath: chromeExecutable,
    }
  : undefined;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.02,
    },
  },
  use: {
    baseURL: "http://127.0.0.1:4175",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: {
        browserName: "chromium",
        launchOptions,
        viewport: { width: 1440, height: 1200 },
      },
    },
    {
      name: "chromium-mobile",
      use: {
        browserName: "chromium",
        launchOptions,
        ...devices["iPhone 13"],
      },
    },
  ],
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 4175",
    url: "http://127.0.0.1:4175",
    reuseExistingServer: true,
    timeout: 120000,
  },
});
