/**
 * OpenNext Cloudflare configuration for Next.js on Cloudflare Pages / Workers.
 * @see https://opennext.js.org/cloudflare
 */
const config = {
  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "dummy",
    },
  },
  edgeExternals: ["node:crypto"],
};

export default config;
