import { Check, CircleAlert, X } from 'lucide-react';
const icons = { pass: Check, warn: CircleAlert, fail: X };
export default function CheckList({ categories }) {
  return <div className="checks">{Object.values(categories).flatMap((category) => category.checks.map((check, i) => { const Icon = icons[check.status]; return <div className="check-row" key={`${category.label}-${i}`}><span className={`check-icon ${check.status}`}><Icon size={15} /></span><div><b>{check.name}</b><small>{category.label}</small></div><span className={`status ${check.status}`}>{check.status}</span></div>; }))}</div>;
}
