import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("https://accordexpo.com"),
  SITE_ENV: z.enum(["development", "staging", "production", "test"]).default("development"),
});

export const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  SITE_ENV: process.env.SITE_ENV,
});

export const siteUrl = new URL(publicEnv.NEXT_PUBLIC_SITE_URL);
