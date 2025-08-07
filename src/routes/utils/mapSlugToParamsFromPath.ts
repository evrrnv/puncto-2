import { ParamValue } from 'next/dist/server/request/params';

export function mapSlugToParamsFromPath({
  routePath,
  slug = [],
}: {
  routePath: string;
  slug?: string[] | ParamValue;
}): Record<string, string> {
  const staticParts = routePath.split('/').filter(Boolean);
  const params: Record<string, string> = {};
  let slugIndex = 0;

  for (const part of staticParts) {
    const isParam = part.startsWith('[') && part.endsWith(']');
    if (isParam) {
      const key = part.slice(1, -1);
      params[key] = decodeURIComponent(slug[slugIndex] ?? '');
      slugIndex++;
    } else {
      // skip static part like 'contracts'
    }
  }

  return params;
}
