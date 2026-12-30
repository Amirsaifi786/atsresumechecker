export default function CategoryBar({ category }) {
  const state = category.score >= 75 ? 'pass' : category.score >= 45 ? 'warn' : 'fail';
  return <div className="category-row"><div className="category-title"><span>{category.label}</span><strong>{category.score}<small>/100</small></strong></div><div className="bar-track"><span className={`bar-fill ${state}`} style={{ width: `${category.score}%` }} /></div><p>{category.weight.toFixed(1).replace('.0', '')}% of score</p></div>;
}
