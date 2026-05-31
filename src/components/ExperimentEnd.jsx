export default function ExperimentEnd({ onRestart }) {
  return (
    <div className="screen experiment-end">
      <div className="cushie-bubble">
        <span className="cushie-name">🐕 クーシー</span>
        <p className="cushie-text">
          OK。<br />
          そのままいってもいいし、<br />
          もう一回やってみてもいい。
        </p>
      </div>
      <button className="restart-btn" onClick={onRestart}>
        もう一回
      </button>
    </div>
  );
}
