export const weights = { formatting: 20, structure: 15, contact: 5, keywords: 25, content: 25, dates: 5, readability: 5 };
export function activeWeights(hasJD) {
  if (hasJD) return weights;
  const { keywords, ...base } = weights;
  const total = Object.values(base).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(base).map(([key, value]) => [key, value + keywords * value / total]));
}
