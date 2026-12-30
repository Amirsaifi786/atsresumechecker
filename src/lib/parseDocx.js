import mammoth from 'mammoth/mammoth.browser';
export async function parseDocx(file) {
  const text = (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value.trim();
  return { text, pageCount: null, scanned: text.length < 30 };
}
