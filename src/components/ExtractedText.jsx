import { useState } from 'react';
export default function ExtractedText({ text }) {
  const [open, setOpen] = useState(false);
  return <section className="panel extracted"><button className="text-toggle" onClick={() => setOpen(!open)}><span><b>How a bot sees your resume</b><small>Review the text that was extracted from your file.</small></span><span>{open ? 'Hide' : 'Show'} text</span></button>{open && <pre>{text || 'No readable text was extracted.'}</pre>}</section>;
}
