// Additive Cloudflare Workers config. The original astro.config.mjs is untouched;
// this file is selected with `astro build --config astro.config.cloudflare.mjs`.
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import baseConfig from "./astro.config.mjs";

export default defineConfig({
  ...baseConfig,
  // Prerender in Node: this site's build-time GitHub GraphQL fetch needs a User-Agent,
  // which workerd's fetch does not send.
  adapter: cloudflare({ imageService: "passthrough", prerenderEnvironment: "node" }),
  // Static sites need no session store; prevents an auto-provisioned KV binding.
  session: false,
});
