import type { AnalyticsEnv } from "./types";

import { z } from "zod";

import {
  DEFAULT_API_HOST,
  resolveUiHost,
} from "./posthog-hosts";

export const INGEST_PATH = "/ingest";

const observabilityEnvSchema = z.object({
  // Optional: analytics stays off without a key instead of failing every request.
  NEXT_PUBLIC_POSTHOG_KEY: z.string().default(""),
  NEXT_PUBLIC_POSTHOG_HOST: z.string().url().default(DEFAULT_API_HOST),
  NEXT_PUBLIC_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_POSTHOG_ENABLED: z.coerce.boolean().default(false),
});

type ObservabilityEnv = z.infer<typeof observabilityEnvSchema>;

export function loadObservabilityEnv(): ObservabilityEnv {
  const env = observabilityEnvSchema.parse({
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY || undefined,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST || undefined,
    NEXT_PUBLIC_ENV: process.env.NEXT_PUBLIC_ENV || undefined,
    NEXT_PUBLIC_POSTHOG_ENABLED: process.env.NEXT_PUBLIC_POSTHOG_ENABLED,
  });
  return {
    ...env,
    NEXT_PUBLIC_POSTHOG_ENABLED:
      env.NEXT_PUBLIC_POSTHOG_ENABLED && !!env.NEXT_PUBLIC_POSTHOG_KEY,
  };
}

export function getPostHogConfigFromEnv(env: ObservabilityEnv) {
  const apiHost = env.NEXT_PUBLIC_POSTHOG_HOST;

  return {
    key: env.NEXT_PUBLIC_POSTHOG_KEY,
    apiHost,
    uiHost: resolveUiHost(apiHost),
    env: env.NEXT_PUBLIC_ENV satisfies AnalyticsEnv,
  };
}
