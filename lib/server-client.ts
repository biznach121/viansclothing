/**
 * Server-side Cimplify client with automatic demo/live switching.
 *
 * - Demo mode (NEXT_PUBLIC_DEMO_MODE=1, no real key): returns a client whose
 *   fetch pipes in-process into the embedded mock seeded with Vian's
 *   catalogue — zero network, works in dev and on deployed previews.
 * - Live mode (cpk_live_/cpk_test_ key set): defers to the SDK's
 *   getServerClient, which talks to hosted Cimplify. Nothing to change at
 *   go-live beyond setting the key.
 *
 * Pages import { getServerClient, tags, … } from "@/lib/server-client" —
 * everything else re-exports from @cimplify/sdk/server unchanged.
 */

import { createCimplifyClient, type CimplifyClient } from "@cimplify/sdk";
import { getServerClient as sdkGetServerClient } from "@cimplify/sdk/server";
import { isDemoMode } from "./demo/mode";
import { demoFetch } from "./demo/mock";

export * from "@cimplify/sdk/server";

let demoClient: CimplifyClient | null = null;

export function getServerClient(
  ...args: Parameters<typeof sdkGetServerClient>
): ReturnType<typeof sdkGetServerClient> {
  if (!isDemoMode()) return sdkGetServerClient(...args);
  if (!demoClient) {
    demoClient = createCimplifyClient({
      baseUrl: "http://vians-demo.internal",
      publicKey: "mock-dev",
      suppressPublicKeyWarning: true,
      fetch: demoFetch,
    });
  }
  return demoClient as ReturnType<typeof sdkGetServerClient>;
}
