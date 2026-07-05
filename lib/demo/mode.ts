/**
 * Demo-mode switch.
 *
 * Demo mode serves a built-in Vian's Clothing catalogue from an embedded
 * in-process mock API — no external backend needed. It is on when
 * `NEXT_PUBLIC_DEMO_MODE=1` AND no real Cimplify key is configured.
 *
 * The moment a real `cpk_live_…` / `cpk_test_…` key is set, demo mode turns
 * itself off and every read/write automatically targets hosted Cimplify —
 * no code changes required to go live.
 */

export function hasRealCimplifyKey(): boolean {
  const key = process.env.NEXT_PUBLIC_CIMPLIFY_PUBLIC_KEY?.trim() ?? "";
  return key.startsWith("cpk_live_") || key.startsWith("cpk_test_");
}

export function isDemoMode(): boolean {
  if (hasRealCimplifyKey()) return false;
  return process.env.NEXT_PUBLIC_DEMO_MODE?.trim() === "1";
}
