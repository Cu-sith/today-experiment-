export default function ExperimentList({ experiments, onSelect }) {
  return (
    <div className="screen experiment-list">
      <div className="cushie-bubble small">
        <span className="cushie-name">🐕 クーシー</span>
        <p className="cushie-text">どれかやってみる？</p>
      </div>
      <div className="experiments">
        {experiments.map((exp, index) => (
          <button
            key={exp.id}
            className={`experiment-card ${index === 0 ? 'featured' : ''}`}
            onClick={() => onSelect(exp)}
          >
            <div className="exp-header">
              <span className="exp-name">{exp.name}</span>
              {index === 0 && <span className="exp-tag">試してみる？</span>}
            </div>
            <p className="exp-short">{exp.shortDesc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
