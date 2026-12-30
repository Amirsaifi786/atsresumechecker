export function buildSuggestions(categories) {
  return Object.entries(categories)
    .flatMap(([category, data]) => (data.checks || []).filter((c) => c.status !== 'pass').map((c) => ({ category, title: c.name, suggestion: c.suggestion, impact: data.weight * (c.status === 'fail' ? 1 : .55) * (100 - data.score) / 100 })))
    .sort((a, b) => b.impact - a.impact).slice(0, 6);
}
