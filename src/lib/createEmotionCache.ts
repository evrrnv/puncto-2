import createCache from '@emotion/cache';

export default function createEmotionCache() {
  let insertionPoint;

  if (typeof document !== 'undefined') {
    insertionPoint = document.querySelector<HTMLMetaElement>(
      'meta[name="emotion-insertion-point"]',
    );
  }

  return createCache({
    key: 'mui',
    prepend: true,
    insertionPoint: insertionPoint ?? undefined,
  });
}
