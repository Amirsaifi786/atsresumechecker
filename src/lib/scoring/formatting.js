export function formattingRule(text, pageCount) {
  const lines = text.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  const odd = (text.match(/[\uFFFD\u25A0\u25A1\u25C6\u25C7\u2022]{2,}/g) || []).length;
  const shortRatio = lines.length ? lines.filter((x) => x.length < 18).length / lines.length : 1;
  const hasColumns = lines.length > 12 && shortRatio > 0.58;
  const parts = [
    { name: 'Readable text layer', ok: text.trim().length >= 100, points: 35, status: text.trim().length >= 100 ? 'pass' : 'fail', suggestion: 'Export a text-based PDF or DOCX so resume text can be selected and copied.' },
    { name: 'Page count', ok: pageCount == null || (pageCount >= 1 && pageCount <= 2), points: 20, status: pageCount == null ? 'warn' : pageCount <= 2 ? 'pass' : 'warn', suggestion: 'Keep the resume to one or two pages.' },
    { name: 'Single-column flow', ok: !hasColumns, points: 25, status: hasColumns ? 'warn' : 'pass', suggestion: 'Use a single-column layout and avoid tables or text boxes.' },
    { name: 'Clean characters', ok: odd === 0, points: 20, status: odd ? 'warn' : 'pass', suggestion: 'Replace decorative symbols with standard punctuation and bullets.' },
  ];
  const possible = parts.reduce((n, p) => n + p.points, 0);
  const readable = text.trim().length >= 100;
  return { score: readable ? Math.round(parts.filter((p) => p.ok).reduce((n, p) => n + p.points, 0) / possible * 100) : 0, checks: parts };
}
