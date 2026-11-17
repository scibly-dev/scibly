/**
 * The public URLs both Next apps read, settled once in next.config so they can
 * never disagree. `NEXT_PUBLIC_BASE_URL` is no longer configured by hand: it is
 * always the app's own URL, because a base URL that drifted from
 * `NEXT_PUBLIC_APP_URL`/`NEXT_PUBLIC_WEB_URL` (a trailing slash was enough)
 * sent the proxy's cross-app redirect round in a loop.
 *
 * On Vercel the app's own URL falls back to the project's production domain,
 * so each project only has to be told where the *other* one lives.
 *
 * @param {"NEXT_PUBLIC_APP_URL" | "NEXT_PUBLIC_WEB_URL"} own
 * @returns {Record<string, string>} for next.config's `env`, which inlines them into every bundle
 */
export function settleSiteUrls(own) {
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  process.env[own] ||= vercelUrl ? `https://${vercelUrl}` : "";

  /** @type {Record<string, string>} */
  const urls = {};
  for (const key of ["NEXT_PUBLIC_APP_URL", "NEXT_PUBLIC_WEB_URL"]) {
    const value = process.env[key]?.trim().replace(/\/+$/, "");
    if (value) urls[key] = value;
    else delete process.env[key];
  }
  if (urls[own]) urls.NEXT_PUBLIC_BASE_URL = urls[own];

  Object.assign(process.env, urls);
  return urls;
}
