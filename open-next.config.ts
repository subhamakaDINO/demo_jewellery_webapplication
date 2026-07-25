import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext Cloudflare config.
 * @see https://opennext.js.org/cloudflare
 *
 * `buildCommand` is set to `npx next build` (not `npm run build`) so that
 * package.json `"build": "opennextjs-cloudflare build"` does not recurse
 * when Cloudflare CI runs the default Build command.
 */
export default {
  ...defineCloudflareConfig(),
  buildCommand: "npx next build",
};
