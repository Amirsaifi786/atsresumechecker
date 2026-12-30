import { detectSections } from '../detectSections';
export function structureRule(text) {
  const sections = detectSections(text);
  const expected = ['summary', 'skills', 'experience', 'education'];
  const present = expected.filter((key) => new RegExp(`(^|\\n)\\s*(professional )?${key}|work ${key}`, 'i').test(text));
  const order = ['summary', 'skills', 'experience', 'education'].map((k) => text.toLowerCase().search(new RegExp(k === 'experience' ? 'experience|employment history|work history' : k))).filter((x) => x >= 0);
  const ordered = present.length > 0 && order.every((value, index) => index === 0 || order[index - 1] <= value);
  const score = Math.round((present.length / expected.length * 80) + (ordered ? 20 : 0));
  return { score, sections, checks: [{ name: 'Standard headings', status: present.length >= 3 ? 'pass' : present.length ? 'warn' : 'fail', suggestion: 'Add clearly labeled Summary, Skills, Work Experience, and Education sections.' }, { name: 'Sensible section order', status: ordered ? 'pass' : 'warn', suggestion: 'Arrange sections in a familiar order, with experience and education easy to locate.' }] };
}
