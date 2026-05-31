import { useState } from 'react';
import Timer from './Timer';

export default function ExperimentDetail({ experiment, onDone }) {
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  const hasTimer = Boolean(experiment.timerSeconds);
  const showSkip = hasTimer && timerStarted && !timerDone;

  return (
    <div className="screen experiment-detail">
      <div className="exp-detail-card">
        <h2 className="exp-detail-name">{experiment.name}</h2>
        <p className="exp-detail-desc">{experiment.description}</p>

        {hasTimer && (
          <div className="timer-section">
            {!timerStarted ? (
              <button
                className="timer-start-btn"
                onClick={() => setTimerStarted(true)}
              >
                タイマーをスタート
              </button>
            ) : (
              <Timer
                seconds={experiment.timerSeconds}
                onDone={() => setTimerDone(true)}
              />
            )}
          </div>
        )}
      </div>

      <button className="done-btn" onClick={onDone}>
        {showSkip ? 'スキップして終わる' : 'おわった'}
      </button>
    </div>
  );
}
