import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext Cloudflare config.
 * @see https://opennext.js.org/cloudflare
 */
export default defineCloudflareConfig({
  // Use dummy caches for first deploy; switch to R2 / KV later for ISR.
});
