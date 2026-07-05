/**
 * Embedded demo API — an in-process instance of the SDK's mock server,
 * seeded with the Vian's Clothing catalogue. Serves /api/v1 via the route
 * handler in app/api/v1/[[...path]]/route.ts and in-process reads for
 * Server Components via lib/server-client.ts.
 *
 * Loaded lazily (dynamic import) so live-mode bundles never pull in the
 * mock code. State is in-memory per server instance — exactly right for a
 * client demo.
 */

import type { MockHandle } from "@cimplify/sdk/mock";
import { seedVians } from "./seed-vians";

let handlePromise: Promise<MockHandle> | null = null;

export function getDemoMock(): Promise<MockHandle> {
  if (!handlePromise) {
    handlePromise = (async () => {
      const { createMockApp } = await import("@cimplify/sdk/mock");
      const handle = createMockApp({ seed: "empty", authMode: "permissive" });
      // Overwrite the empty-seed placeholder business in place so the
      // mock's captured defaultBusinessId stays valid for auth/cart/checkout.
      seedVians(handle.deps.registry, handle.deps.defaultBusinessId);
      return handle;
    })();
  }
  return handlePromise;
}

/** fetch-compatible entry into the embedded demo API (no network). */
export const demoFetch: typeof fetch = async (input, init) => {
  const mock = await getDemoMock();
  return mock.app.fetch(new Request(input, init));
};
