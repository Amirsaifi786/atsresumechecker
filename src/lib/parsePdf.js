import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
export async function parsePdf(file) {
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i += 1) {
    const content = await (await pdf.getPage(i)).getTextContent();
    const positioned = content.items.filter((item) => item.str.trim()).map((item) => ({
      str: item.str.trim(), x: item.transform?.[4] ?? 0, y: item.transform?.[5] ?? 0,
    })).sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const item of positioned) {
      const row = lines.find((candidate) => Math.abs(candidate.y - item.y) < 3);
      if (row) row.items.push(item); else lines.push({ y: item.y, items: [item] });
    }
    pages.push(lines.sort((a, b) => b.y - a.y).map((row) => row.items.sort((a, b) => a.x - b.x).map((item) => item.str).join(' ')).join('\n'));
  }
  const text = pages.join('\n\n').replace(/[ \t]+/g, ' ').trim();
  return { text, pageCount: pdf.numPages, scanned: text.length < 30 };
}
