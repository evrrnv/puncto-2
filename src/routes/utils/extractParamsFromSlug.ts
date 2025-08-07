// Not used anywhere

export function extractParamsFromSlug({
  path,
  slug,
}: {
  path: string;
  slug: string[];
}) {
  if (!path || !slug) {
    throw new Error('Path and slug must be provided');
  }

  let patternParts = path.split('/').filter(Boolean);

  // Optional: Adjust for common layout prefixes like 'contracts' (custom logic)
  if (patternParts[0] === 'contracts' && slug[0] !== 'contracts') {
    patternParts = patternParts.slice(1);
  }

  if (slug.length !== patternParts.length) {
    return {};
  }

  const params: Record<string, string> = {};

  for (let i = 0; i < patternParts.length; i++) {
    const patternPart = patternParts[i];
    const slugPart = slug[i];

    if (patternPart.startsWith('[') && patternPart.endsWith(']')) {
      const key = patternPart.slice(1, -1); // remove [ and ]
      params[key] = slugPart;
    } else if (patternPart !== slugPart) {
      // Static segment mismatch
      return {};
    }
  }

  return params;
}
