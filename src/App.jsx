import { useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Moon, Sun, Sparkles } from 'lucide-react';
import UploadCard from './components/UploadCard';
import ScoreGauge from './components/ScoreGauge';
import CategoryBar from './components/CategoryBar';
import CheckList from './components/CheckList';
import KeywordChips from './components/KeywordChips';
import ExtractedText from './components/ExtractedText';
import FixList from './components/FixList';
import { scoreResume } from './lib/scoreResume';

async function downloadReport(result) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF(); let y = 18;
  const line = (text, size = 11, gap = 7) => { doc.setFontSize(size); const lines = doc.splitTextToSize(String(text), 175); if (y + lines.length * gap > 280) { doc.addPage(); y = 18; } doc.text(lines, 18, y); y += lines.length * gap; };
  line('ResumeSignal · ATS compatibility report', 18, 10); line(`Score: ${result.score}/100`, 16, 10);
  line('This score estimates compatibility with common ATS parsing and resume review patterns. Real ATS software has no universal score, and a high score does not guarantee an interview.', 10, 6);
  line('Category scores', 14, 9);
  for (const item of Object.values(result.categories)) line(`${item.label}: ${item.score}/100 (${item.weight.toFixed(1)}% weight)`, 11, 7);
  line('Fix these first', 14, 9);
  for (const item of result.suggestions) line(`• ${item.title}: ${item.suggestion}`, 10, 6);
  if (result.hasJD) { line('Matched keywords', 14, 9); line(result.keywords.matched.join(', ') || 'None', 10, 6); line('Missing keywords', 14, 9); line(result.keywords.missing.join(', ') || 'None', 10, 6); }
  doc.save('ats-compatibility-report.pdf');
}

function Landing({ onAnalyze, busy, dark, setDark }) {
  return <main className="landing"><header className="topbar wrap"><Link className="brand" to="/"><span className="brand-mark">r</span>resumesignal</Link><button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button></header>
    <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> A clearer way to get past the first scan</div><h1>Make your resume<br/><em>work harder.</em></h1><p>Check how clearly your resume reads, spot missing job keywords, and get practical fixes before you apply.</p><div className="hero-proof"><span><CheckCircle2 size={16}/> Private by design</span><span><CheckCircle2 size={16}/> Free to use</span><span><CheckCircle2 size={16}/> No account needed</span></div></div><UploadCard onAnalyze={onAnalyze} busy={busy}/></section>
    <section className="explainer wrap"><div><span className="step">01</span><h3>Read your resume</h3><p>We extract text locally from PDF and DOCX files.</p></div><div><span className="step">02</span><h3>Check key signals</h3><p>See parsing, section, content, and keyword checks.</p></div><div><span className="step">03</span><h3>Make focused edits</h3><p>Start with the improvements that matter most.</p></div></section>
    <footer className="site-footer wrap"><span>ResumeSignal</span><span>Thoughtful feedback for your next application.</span></footer></main>;
}

function Results({ result, rawText, fileName, onReset, dark, setDark }) {
  if (!result) return <Navigate to="/" replace/>;
  const grade = result.score >= 80 ? 'Strong signals' : result.score >= 60 ? 'Room to improve' : 'Needs attention';
  return <main className="results-page"><header className="topbar wrap"><Link className="brand" to="/"><span className="brand-mark">r</span>resumesignal</Link><div className="header-actions"><button className="text-button" onClick={onReset}><ArrowLeft size={15}/> New check</button><button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button></div></header>
    <div className="results wrap"><div className="results-heading"><div><p className="eyebrow">Resume review · {fileName}</p><h1>Your compatibility snapshot</h1><p>Here’s how your resume performed across common ATS readability checks.</p></div><button className="secondary-button" onClick={() => downloadReport(result)}>Download PDF report <ArrowRight size={16}/></button></div>
      <div className="score-layout"><section className="panel score-panel"><ScoreGauge score={result.score}/><div><span className={`grade grade-${result.score >= 75 ? 'good' : result.score >= 50 ? 'mid' : 'low'}`}>{grade}</span><h2>ATS compatibility score</h2><p>A practical estimate of how well your resume can be parsed and how clearly it presents relevant information.</p><p className="score-note">Real ATS software has no single universal score. A high score does not guarantee an interview.</p></div></section>
        <section className="panel categories-panel"><div className="panel-heading"><h2>Category scores</h2><span>Based on observable checks</span></div><div className="category-grid">{Object.entries(result.categories).map(([key, category]) => <CategoryBar category={category} key={key}/>)}</div></section></div>
      <div className="results-columns"><section className="panel"><div className="panel-heading"><h2>Fix these first</h2><span>Ordered by score impact</span></div><FixList suggestions={result.suggestions}/></section><section className="panel"><div className="panel-heading"><h2>Check details</h2><span>Pass, warning, or needs attention</span></div><CheckList categories={result.categories}/></section></div>
      {result.hasJD && <section className="panel keyword-panel"><div className="panel-heading"><div><h2>Job description keywords</h2><span>Terms found in the description compared with your resume text</span></div></div><KeywordChips keywords={result.keywords}/></section>}
      {!result.hasJD && <p className="redistributed"><Sparkles size={16}/> Add a job description next time to include keyword matching. Its weight was redistributed across the other categories for this score.</p>}
      <ExtractedText text={rawText}/><div className="bottom-note"><span>What this score means</span><p>This tool measures common formatting, content, and job relevance signals. Each employer configures its ATS differently, so use the findings as editing guidance rather than a hiring prediction.</p></div>
    </div></main>;
}

export default function App() {
  const navigate = useNavigate(); const location = useLocation();
  const [dark, setDark] = useState(localStorage.getItem('resume-theme') === 'dark');
  const [busy, setBusy] = useState(false); const [result, setResult] = useState(location.state?.result || null); const [rawText, setRawText] = useState(location.state?.rawText || ''); const [fileName, setFileName] = useState(location.state?.fileName || 'Resume'); const [error, setError] = useState('');
  const theme = (value) => { setDark(value); localStorage.setItem('resume-theme', value ? 'dark' : 'light'); };
  const analyze = async (file, jd) => {
    setBusy(true); setError('');
    try {
      const parsed = file.name.toLowerCase().endsWith('.pdf')
        ? await (await import('./lib/parsePdf')).parsePdf(file)
        : await (await import('./lib/parseDocx')).parseDocx(file);
      if (parsed.scanned) throw new Error('No readable text was found. This PDF looks scanned or image-only, and ATS software may not be able to read it. Try an OCR text PDF or upload the DOCX version.');
      const checked = scoreResume({ text: parsed.text, jd, pageCount: parsed.pageCount });
      setResult(checked); setRawText(parsed.text); setFileName(file.name); navigate('/results', { state: { result: checked, rawText: parsed.text, fileName: file.name } });
    } catch (e) { setError(e.message || 'We could not read this file. Try exporting it as PDF or DOCX and upload again.'); }
    finally { setBusy(false); }
  };
  const reset = () => { setResult(null); setRawText(''); setError(''); navigate('/'); };
  return <div className={dark ? 'app dark' : 'app'}><Routes><Route path="/" element={<><Landing onAnalyze={analyze} busy={busy} dark={dark} setDark={theme}/>{error && <div className="error-toast" role="alert">{error}</div>}</>}/><Route path="/results" element={<Results result={result || location.state?.result} rawText={rawText || location.state?.rawText} fileName={fileName || location.state?.fileName} onReset={reset} dark={dark} setDark={theme}/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></div>;
}
