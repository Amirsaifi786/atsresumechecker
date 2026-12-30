export function contactRule(text) {
  const checks = [
    ['Email', /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(text), 'Add a professional email address near the top of the resume.'],
    ['Phone', /(?:\+?\d[\d().\s-]{7,}\d)/.test(text), 'Add a phone number with country or area code.'],
    ['Location', /\b(city|state|province|country|remote|united states|canada|india|uk)\b/i.test(text) || /,\s*[A-Z]{2}\b/.test(text), 'Add your city and region, or a clear remote location.'],
    ['Professional link', /linkedin\.com|github\.com|portfolio|https?:\/\//i.test(text), 'Add a LinkedIn, GitHub, or portfolio link if relevant.'],
  ].map(([name, ok, suggestion]) => ({ name, status: ok ? 'pass' : 'warn', ok, suggestion }));
  return { score: Math.round(checks.filter((x) => x.ok).length / checks.length * 100), checks };
}
