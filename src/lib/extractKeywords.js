import synonyms from './synonyms.json';
import skills from './skills.json';
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9+#.]+/g, ' ').trim();
const escaped = (s) => normalize(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function extractKeywords(jd, resume) {
  if (!jd?.trim()) return { matched: [], missing: [], keywords: [] };
  const haystack = normalize(jd);
  const keywords = [...new Set(skills.filter((skill) => {
    const variants = [skill, ...(synonyms[normalize(skill)] || [])];
    return variants.some((variant) => new RegExp(`(^| )${escaped(variant)}($| )`, 'i').test(haystack));
  }))];
  const resumeText = normalize(resume);
  const has = (word) => new RegExp(`(^| )${escaped(word)}($| )`, 'i').test(resumeText);
  const matched = []; const missing = [];
  for (const keyword of keywords) (has(keyword) || (synonyms[normalize(keyword)] || []).some(has) ? matched : missing).push(keyword);
  return { matched, missing, keywords };
}
