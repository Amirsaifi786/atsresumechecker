import { describe, expect, it } from 'vitest';
import { scoreResume } from './scoreResume';
import { formattingRule } from './scoring/formatting';

const good = `Alex Morgan\nSeattle, WA · alex@example.com · linkedin.com/in/alexmorgan\n\nSUMMARY\nProduct engineer with 7 years building reliable web products and leading cross-functional teams.\n\nSKILLS\nJavaScript, TypeScript, React, Node.js, PostgreSQL, AWS, Docker, Kubernetes\n\nWORK EXPERIENCE\nSenior Engineer · Northstar · Jan 2022 – Mar 2025\n- Built a React and TypeScript dashboard used by 18,000 customers, improving task completion by 32%.\n- Automated AWS deployment workflows and reduced release time from 40 minutes to 12 minutes.\n- Led five engineers to deliver an accessible billing experience across 12 markets.\n\nEngineer · Bright Labs · Jun 2019 – Dec 2021\n- Developed Node.js APIs serving 2 million monthly requests at 99.95% uptime.\n- Improved PostgreSQL query performance by 45% through indexing and workload analysis.\n\nEDUCATION\nB.S. Computer Science · State University · 2019`;

const bad = `A M\nhello\n\nEXPERIENCE\nResponsible for various things.\nI helped with projects.\nI did a lot of work and was responsible for the team.\n\nSKILLS\nSome computers\n\nEDUCATION\nSchool`;

describe('ATS compatibility score', () => {
  it('scores a strong, structured resume higher than a weak resume', () => {
    const high = scoreResume({ text: good, pageCount: 1 });
    const low = scoreResume({ text: bad, pageCount: 1 });
    expect(high.score).toBeGreaterThan(low.score);
    expect(high.score).toBeGreaterThanOrEqual(65);
  });

  it('finds JD keywords and recognizes aliases', () => {
    const result = scoreResume({ text: good, jd: 'JavaScript, Kubernetes, PostgreSQL and Python experience required.' });
    expect(result.keywords.matched).toEqual(expect.arrayContaining(['JavaScript', 'Kubernetes', 'PostgreSQL']));
    expect(result.keywords.missing).toContain('Python');
    expect(result.categories.keywords).toBeDefined();
  });

  it('redistributes keyword weight when no JD is supplied', () => {
    const result = scoreResume({ text: good, pageCount: 1 });
    expect(result.categories.keywords).toBeUndefined();
    expect(Object.values(result.categories).reduce((sum, c) => sum + c.weight, 0)).toBeCloseTo(100);
  });

  it('flags empty or scanned-like text as unreadable', () => {
    const scannedLike = scoreResume({ text: '', pageCount: 1 });
    expect(formattingRule('', 1).score).toBeLessThan(40);
    expect(scannedLike.score).toBeLessThan(scoreResume({ text: bad, pageCount: 1 }).score);
  });
});
