const groups = {
  contact: /^(contact|email|phone|linkedin|portfolio|website)$/i,
  summary: /^(summary|professional summary|profile|objective|about me)$/i,
  skills: /^(skills|technical skills|core competencies|technologies|expertise)$/i,
  experience: /^(experience|work experience|professional experience|employment history|work history)$/i,
  education: /^(education|academic background|certifications|licenses)$/i,
  other: /^(projects|volunteer experience|awards|publications|interests|languages)$/i,
};
export function detectSections(text) {
  const sections = Object.fromEntries(Object.keys(groups).map((key) => [key, '']));
  const lines = text.split(/\r?\n/);
  const headerLines = lines.slice(0, 8);
  const contactPattern = /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?:\+?\d[\d().\s-]{7,}\d)|linkedin\.com|github\.com|portfolio|https?:\/\//i;
  const contactIndexes = new Set(headerLines.flatMap((line, index) => contactPattern.test(line) ? [index] : []));
  let current = 'other';
  for (const [index, line] of lines.entries()) {
    const found = Object.entries(groups).find(([, re]) => re.test(line.trim().replace(/[:|]+$/, '')));
    if (found) current = found[0];
    else if (contactIndexes.has(index)) sections.contact += `${line}\n`;
    else sections[current] += `${line}\n`;
  }
  return Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, v.trim()]));
}
