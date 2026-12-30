import { activeWeights } from './weights';
import { extractKeywords } from './extractKeywords';
import { formattingRule } from './scoring/formatting';
import { structureRule } from './scoring/structure';
import { contactRule } from './scoring/contact';
import { contentRule } from './scoring/content';
import { datesRule } from './scoring/dates';
import { readabilityRule } from './scoring/readability';
import { buildSuggestions } from './buildSuggestions';

export function scoreResume({ text, jd = '', pageCount = null }) {
  const hasJD = Boolean(jd.trim());
  const weights = activeWeights(hasJD);
  const format = formattingRule(text, pageCount);
  const structure = structureRule(text);
  const contact = contactRule(text);
  const content = contentRule(text);
  const dates = datesRule(text);
  const readability = readabilityRule(text);
  const keywordData = extractKeywords(jd, text);
  const keywordScore = keywordData.keywords.length ? Math.round(keywordData.matched.length / keywordData.keywords.length * 100) : 0;
  const categories = {
    formatting: { label: 'Formatting & parseability', ...format },
    structure: { label: 'Section structure', ...structure },
    contact: { label: 'Contact information', ...contact },
    ...(hasJD ? { keywords: { label: 'Job keyword match', score: keywordScore, checks: [{ name: `${keywordData.matched.length} of ${keywordData.keywords.length} JD terms found`, status: keywordScore >= 70 ? 'pass' : keywordScore >= 40 ? 'warn' : 'fail', suggestion: 'Work relevant missing terms into truthful descriptions of your experience.' }] } } : {}),
    content: { label: 'Content quality', ...content },
    dates: { label: 'Dates & consistency', ...dates },
    readability: { label: 'Length & readability', ...readability },
  };
  for (const [key, category] of Object.entries(categories)) category.weight = weights[key];
  const score = Math.round(Object.entries(categories).reduce((n, [key, category]) => n + category.score * weights[key] / 100, 0));
  return { score, categories, keywords: keywordData, sections: structure.sections, suggestions: buildSuggestions(categories), hasJD, pageCount };
}
