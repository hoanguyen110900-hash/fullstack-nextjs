import { defineConfig } from "@playwright/test"
import dotenv from "dotenv"

// Never fall back to the database used by a normal Next.js dev server.
const testEnv = process.env.CI
  ? process.env
  : dotenv.config({ path: ".env.test", quiet: true }).parsed

if (!testEnv?.DATABASE_URL || !testEnv.NEXTAUTH_SECRET || !testEnv.NEXTAUTH_URL) {
  throw new Error("Set DATABASE_URL, NEXTAUTH_SECRET and NEXTAUTH_URL in .env.test or CI")
}

export default defineConfig({
  testDir: "./tests",
  // tests share the same database, so they can not be run in parallel
  workers: 1,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "html" : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: false,
    env: {
      DATABASE_URL: testEnv.DATABASE_URL,
      NEXTAUTH_SECRET: testEnv.NEXTAUTH_SECRET,
      NEXTAUTH_URL: testEnv.NEXTAUTH_URL,
      E2E_TEST: "1",
    },
  },
})
