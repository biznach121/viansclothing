/**
 * Demo-mode API endpoint. In demo mode every same-origin /api/v1 request
 * (browser cart, checkout, catalogue) is served by the embedded mock seeded
 * with Vian's catalogue — works locally and on any deployment with no
 * backend. In live mode this handler is shadowed by the beforeFiles rewrite
 * in next.config.ts, which proxies /api/v1 straight to hosted Cimplify.
 */

import { isDemoMode } from "@/lib/demo/mode";
import { demoFetch } from "@/lib/demo/mock";

export const dynamic = "force-dynamic";

async function serve(request: Request): Promise<Response> {
  if (!isDemoMode()) {
    return Response.json(
      { error: { code: "DEMO_DISABLED", message: "Demo mode is not enabled." } },
      { status: 503 },
    );
  }
  return demoFetch(request);
}

export {
  serve as GET,
  serve as POST,
  serve as PUT,
  serve as PATCH,
  serve as DELETE,
  serve as OPTIONS,
  serve as HEAD,
};
