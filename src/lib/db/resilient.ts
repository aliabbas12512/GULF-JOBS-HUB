import "server-only";

/**
 * Public pages must never 500 (or hang for ~20s) just because Supabase is
 * missing, paused, slow or unreachable. Public reads go through
 * safePublicRead(): a short timeout, and on any failure the caller gets a
 * sensible fallback (empty list / defaults) so the page renders fast with
 * an empty state. Admin and write paths do NOT use this — they keep
 * throwing so failures are loud and nothing is silently overwritten.
 */
export const PUBLIC_DB_TIMEOUT_MS = 1500;

export type ReadOptions = {
  /** Admin/write-adjacent reads: throw instead of falling back. */
  strict?: boolean;
  timeoutMs?: number;
};

export function withTimeout<T>(promise: PromiseLike<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`${label} timed out after ${ms}ms`)),
      ms
    );
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

export async function safePublicRead<T>(
  label: string,
  read: () => Promise<T>,
  fallback: T,
  options: ReadOptions = {}
): Promise<T> {
  const ms = options.timeoutMs ?? PUBLIC_DB_TIMEOUT_MS;
  try {
    // read() is invoked inside the try so a synchronous throw (e.g. the
    // Supabase client proxy throwing on missing env vars) is caught too.
    return await withTimeout(read(), ms, label);
  } catch (err) {
    if (options.strict) throw err;
    console.error(
      `[public-read] ${label} failed, serving fallback:`,
      err instanceof Error ? err.message : err
    );
    return fallback;
  }
}

/**
 * Like safePublicRead, but tells the caller whether the fallback was used.
 * Slug pages need this to distinguish "row really doesn't exist" (404)
 * from "database is down" (render an empty state with a derived name).
 */
export async function publicReadResult<T>(
  label: string,
  read: () => Promise<T>,
  fallback: T,
  options: ReadOptions = {}
): Promise<{ value: T; degraded: boolean }> {
  const ms = options.timeoutMs ?? PUBLIC_DB_TIMEOUT_MS;
  try {
    return { value: await withTimeout(read(), ms, label), degraded: false };
  } catch (err) {
    if (options.strict) throw err;
    console.error(
      `[public-read] ${label} failed, serving fallback:`,
      err instanceof Error ? err.message : err
    );
    return { value: fallback, degraded: true };
  }
}

/** Fire-and-forget public writes (view/search logging): never block or fail a page. */
export async function safePublicWrite(label: string, write: () => Promise<unknown>): Promise<void> {
  try {
    await withTimeout(write(), PUBLIC_DB_TIMEOUT_MS, label);
  } catch (err) {
    console.error(
      `[public-write] ${label} failed (ignored):`,
      err instanceof Error ? err.message : err
    );
  }
}
