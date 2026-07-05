// The SDK ships `@cimplify/sdk/mock` without type declarations (its
// package.json points at a d.ts that isn't published). Minimal surface we use.
declare module "@cimplify/sdk/mock" {
  export interface MockRegistryStore<T = unknown> {
    get(id: string): T | undefined;
    put(id: string, value: T): void;
    reset(): void;
  }

  export interface MockRegistry {
    businesses: MockRegistryStore<Record<string, unknown>>;
    categories: MockRegistryStore<Record<string, unknown>>;
    products: MockRegistryStore<Record<string, unknown>>;
    variantAxes: MockRegistryStore<Record<string, unknown>>;
    variants: MockRegistryStore<Record<string, unknown>>;
    collections: MockRegistryStore<Record<string, unknown>>;
    tags: MockRegistryStore<Record<string, unknown>>;
    [store: string]: MockRegistryStore<Record<string, unknown>>;
  }

  export interface MockDeps {
    registry: MockRegistry;
    defaultBusinessId: string;
    resetAll(seed?: string): string;
  }

  export interface MockHandle {
    app: { fetch(request: Request): Response | Promise<Response> };
    deps: MockDeps;
  }

  export interface CreateMockAppOptions {
    seed?: string;
    authMode?: "permissive" | "strict";
    defaultOtp?: string;
    rngSeed?: number;
    cors?: string[] | "*" | false;
    frozenAt?: Date;
  }

  export function createMockApp(options?: CreateMockAppOptions): MockHandle;
  export function applySeed(registry: MockRegistry, name: string): { businessId: string };
}
