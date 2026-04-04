import { vi } from "vitest";

export const useRouter = vi.fn(() => ({
  push: vi.fn(),
  replace: vi.fn(),
  prefetch: vi.fn(),
}));

export const usePathname = vi.fn(() => "/");

export const useSearchParams = vi.fn(() => ({
  get: vi.fn((key: string) => {
    const params: Record<string, string> = {};
    return params[key] ?? null;
  }),
  toString: vi.fn(() => ""),
}));
