import { ParamValue } from 'next/dist/server/request/params';

export function replacePathParams({
  path,
  slug,
}: {
  path: string | undefined;
  slug: Record<string, string | ParamValue>;
}): string {
  if (typeof path !== 'string') {
    throw new Error(`Expected a string path, got: ${typeof path}`);
  }

  return path.replace(/\[([^\]]+)\]/g, (_, key) => {
    if (!(key in slug)) {
      throw new Error(`Missing parameter "${key}" for path "${path}"`);
    }
    const value = slug[key];
    if (typeof value === 'undefined') {
      throw new Error(`Parameter "${key}" is undefined for path "${path}"`);
    }
    return encodeURIComponent(String(value));
  });
}
