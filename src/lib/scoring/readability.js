export function readabilityRule(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 20);
  const avg = sentences.length ? words.length / sentences.length : words.length;
  const score = Math.round((words.length >= 180 && words.length <= 1100 ? 60 : words.length >= 100 && words.length <= 1300 ? 40 : 20) + (avg <= 30 ? 40 : avg <= 40 ? 25 : 10));
  return { score: Math.min(100, score), wordCount: words.length, checks: [
    { name: `Resume length (${words.length} words)`, status: words.length >= 180 && words.length <= 1100 ? 'pass' : 'warn', suggestion: 'Keep most resumes concise, usually around 1 to 2 pages and focused on relevant work.' },
    { name: 'Readable sentence length', status: avg <= 30 ? 'pass' : 'warn', suggestion: 'Prefer short, direct statements over dense paragraphs.' },
  ] };
}
