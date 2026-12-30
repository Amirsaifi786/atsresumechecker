export function datesRule(text) {
  const dates = [...text.matchAll(/\b(?:19|20)\d{2}\b|\b(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(?:19|20)?\d{2}\b/gi)].map((m) => m[0]);
  const formats = new Set(dates.map((d) => /^\d{4}$/.test(d) ? 'year' : 'month-year'));
  const datedLines = text.split(/\r?\n/).filter((line) => /\b(?:19|20)\d{2}\b/.test(line));
  const ranges = datedLines.map((line) => [...line.matchAll(/\b(?:19|20)\d{2}\b/g)].map((m) => Number(m[0]))).filter((x) => x.length);
  let desc = true;
  for (let i = 1; i < ranges.length; i += 1) if (Math.max(...ranges[i]) > Math.max(...ranges[i - 1])) desc = false;
  let gapDetected = false;
  for (let i = 1; i < ranges.length; i += 1) {
    const olderEnd = Math.max(...ranges[i]); const newerStart = Math.min(...ranges[i - 1]);
    if (newerStart - olderEnd > 1) gapDetected = true;
  }
  const consistent = formats.size <= 1;
  const checks = [
    { name: 'Consistent date format', status: dates.length && consistent ? 'pass' : 'warn', suggestion: 'Use one date style throughout, such as “Jan 2022 – Mar 2024”.' },
    { name: 'Chronological order', status: dates.length >= 2 && desc ? 'pass' : 'warn', suggestion: 'List roles from newest to oldest.' },
    { name: 'Employment gaps', status: dates.length >= 2 && !gapDetected ? 'pass' : 'warn', suggestion: gapDetected ? 'A date gap over one year appears between dated entries. Add context if this was an employment gap.' : 'If there is a substantial gap, briefly explain it when helpful.' },
  ];
  const score = dates.length === 0 ? 0 : dates.length === 1 ? (consistent ? 50 : 0) : (consistent ? 35 : 0) + (desc ? 40 : 0) + (!gapDetected ? 25 : 0);
  return { score, checks, dates };
}
