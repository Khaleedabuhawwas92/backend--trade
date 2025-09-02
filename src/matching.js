export function matches(signal, filters = {}) {
  const { symbols, minConfidence, sources, tags, priceBetween } = filters;
  if (
    Array.isArray(symbols) &&
    symbols.length &&
    !symbols.includes(signal.symbol)
  )
    return false;
  if (
    typeof minConfidence === 'number' &&
    (signal.confidence ?? 0) < minConfidence
  )
    return false;
  if (
    Array.isArray(sources) &&
    sources.length &&
    !sources.includes(signal.source)
  )
    return false;
  if (Array.isArray(tags) && tags.length) {
    const set = new Set(signal.tags || []);
    if (!tags.some((t) => set.has(t))) return false;
  }
  if (Array.isArray(priceBetween) && priceBetween.length === 2) {
    const first = signal.entries?.[0];
    if (typeof first === 'number') {
      const [min, max] = priceBetween;
      if (first < min || first > max) return false;
    }
  }
  return true;
}
