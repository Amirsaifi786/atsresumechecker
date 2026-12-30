const verbs = /^(built|created|designed|developed|delivered|improved|increased|reduced|launched|led|managed|automated|implemented|optimized|generated|grew|established|streamlined|negotiated|analyzed|shipped|owned|accelerated|resolved|produced|drove|cut|saved|mentored|orchestrated|migrated|integrated|transformed|secured|supported|coordinated|restructured|achieved|enhanced|architected|deployed|scaled|trained|won|advised|authored|raised|converted|expanded|forecasted|measured|partnered|modernized|consolidated|maintained|operated|spearheaded|executed|facilitated|reduced|increased)\b/i;
export function contentRule(text) {
  const bullets = text.split(/\r?\n/).map((s) => s.trim()).filter((s) => /^[-*•▪◦‣]|^\d+[.)]/.test(s));
  const words = bullets.map((b) => b.replace(/^([-*•▪◦‣]|\d+[.)])\s*/, '').split(/\s+/).filter(Boolean));
  const strong = words.filter((w) => verbs.test(w[0] || '')).length;
  const quantified = bullets.filter((b) => /\d|%|\$|\b(?:million|thousand|k users|users|customers|teams|markets)\b/i.test(b)).length;
  const goodLength = words.filter((w) => w.length >= 15 && w.length <= 30).length;
  const weak = /\bresponsible for\b/i.test(text);
  const pronouns = /\b(i|me|my|we|our)\b/i.test(text);
  const openings = words.map((w) => (w[0] || '').toLowerCase());
  const repeated = openings.length - new Set(openings).size;
  const ratio = (n) => bullets.length ? n / bullets.length : 0;
  const checks = [
    { name: 'Action-led bullets', status: ratio(strong) >= .6 ? 'pass' : bullets.length ? 'warn' : 'fail', suggestion: 'Start each experience bullet with a specific action verb.' },
    { name: 'Measurable impact', status: ratio(quantified) >= .4 ? 'pass' : 'warn', suggestion: 'Add numbers, percentages, scope, or time saved to show the result.' },
    { name: 'Bullet length', status: ratio(goodLength) >= .5 ? 'pass' : 'warn', suggestion: 'Aim for concise bullets of about 15 to 30 words.' },
    { name: 'Direct phrasing', status: !weak && !pronouns ? 'pass' : 'warn', suggestion: 'Remove “responsible for” and first-person pronouns; state the action directly.' },
    { name: 'Varied openings', status: repeated === 0 ? 'pass' : 'warn', suggestion: 'Vary repeated opening words across bullets.' },
  ];
  const score = bullets.length ? Math.round((ratio(strong) * 25 + ratio(quantified) * 25 + ratio(goodLength) * 20 + (!weak ? .5 : 0) * 10 + (!pronouns ? .5 : 0) * 10 + (1 - ratio(repeated)) * 10)) : 0;
  return { score: Math.max(0, Math.min(100, score)), checks, bulletCount: bullets.length };
}
