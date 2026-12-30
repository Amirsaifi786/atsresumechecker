import { ArrowUpRight } from 'lucide-react';
export default function FixList({ suggestions }) {
  return <div className="fix-list">{suggestions.length ? suggestions.map((item, i) => <article className="fix-item" key={`${item.category}-${item.title}`}><span className="fix-number">0{i + 1}</span><div><small>{item.category}</small><h3>{item.title}</h3><p>{item.suggestion}</p></div><ArrowUpRight size={17} /></article>) : <p className="muted">Your resume passed all checks in this review.</p>}</div>;
}
