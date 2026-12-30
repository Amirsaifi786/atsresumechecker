export default function ScoreGauge({ score }) {
  const color = score >= 75 ? '#2f9b72' : score >= 50 ? '#dd9c35' : '#e05f64';
  return <div className="gauge" style={{ '--score': `${score}%`, '--gauge-color': color }} aria-label={`ATS compatibility score ${score} out of 100`}><div className="gauge-inner"><b>{score}</b><span>out of 100</span></div></div>;
}
