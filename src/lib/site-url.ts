function normalizeUrl(value: string) {
  const url = value.trim().replace(/\/$/, "");
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (configuredUrl) {
    return normalizeUrl(configuredUrl);
  }

  // Vercel provides this for each deployment when no custom domain is configured.
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

  if (vercelUrl) {
    return normalizeUrl(vercelUrl);
  }

  return "http://localhost:3000";
}
