import { useRef, useState } from 'react';
import { FileUp, FileText, X } from 'lucide-react';
const MAX = 5 * 1024 * 1024;
export default function UploadCard({ onAnalyze, busy }) {
  const input = useRef(null); const [file, setFile] = useState(null); const [jd, setJD] = useState(''); const [error, setError] = useState(''); const [drag, setDrag] = useState(false);
  const choose = (next) => { setError(''); if (!next) return; if (!/\.(pdf|docx)$/i.test(next.name)) return setError('Choose a PDF or DOCX file.'); if (next.size > MAX) return setError('This file is larger than 5 MB. Choose a smaller file.'); setFile(next); };
  const submit = (event) => { event.preventDefault(); if (file) onAnalyze(file, jd); else setError('Add your resume to continue.'); };
  return <form className={`upload-card ${drag ? 'dragging' : ''}`} onSubmit={submit} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); choose(e.dataTransfer.files?.[0]); }}>
    <input ref={input} type="file" hidden accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(e) => choose(e.target.files?.[0])} />
    <div className="dropzone" onClick={() => !file && input.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && input.current?.click()}><span className="upload-icon"><FileUp size={23} /></span>{file ? <div className="chosen-file"><FileText size={19}/><span><b>{file.name}</b><small>{(file.size / 1024 / 1024).toFixed(2)} MB · Ready to check</small></span><button type="button" className="remove-file" onClick={(e) => { e.stopPropagation(); setFile(null); }} aria-label="Remove file"><X size={17}/></button></div> : <><h2>Drop your resume here</h2><p>or <span className="link">browse files</span></p><small>PDF or DOCX · up to 5 MB</small></>}</div>
    <label className="field-label" htmlFor="job-description">Job description <span>Optional</span></label><textarea id="job-description" value={jd} onChange={(e) => setJD(e.target.value)} placeholder="Paste a job description to check your keyword match…" rows="5" />
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button" type="submit" disabled={busy}>{busy ? <><span className="spinner"/> Reading your resume…</> : 'Check my resume'}</button>
    <p className="privacy"><span>⌑</span> Your resume is processed in this browser and never uploaded.</p>
  </form>;
}
