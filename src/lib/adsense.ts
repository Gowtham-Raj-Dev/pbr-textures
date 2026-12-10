/**
 * Monetization settings for textures.codelove.in (or your custom domain).
 *
 * 1. Google AdSense: set ADSENSE_CLIENT = "ca-pub-1282068947061740" once approved.
 * 2. AdMaven (banner/native only, no popunders): paste your placement HTML/script
 *    into <AdSlot /> or enable ADMAVEN_ZONE_ID below.
 * Leave empty ("") while reviewing or preparing for AdSense approval.
 */

export const ADSENSE_CLIENT: string = "";

/** Optional AdSense slot IDs per placement (for manual <ins class="adsbygoogle"> units). */
export const ADSENSE_SLOTS = {
  topBanner: "",
  inFeed: "",
  detailSidebar: "",
} as const;

/** Optional AdMaven banner/native zone ID (never use popunder/redirect formats). */
export const ADMAVEN_ZONE_ID: string = "";
