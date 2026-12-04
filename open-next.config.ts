import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is built ahead of time and never revalidated, so a read-only cache
// served from the static assets is enough. No R2 bucket or KV namespace is needed.
// If pages that revalidate (ISR) are added later, switch to the R2 cache.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
