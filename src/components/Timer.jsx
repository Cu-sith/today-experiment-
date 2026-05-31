import { useState, useEffect, useRef } from 'react';

export default function Timer({ seconds, onDone }) {
  const [remaining, setRemaining] = useState(seconds);
  const doneCalled = useRef(false);

  useEffect(() => {
    if (remaining <= 0) {
      if (!doneCalled.current) {
        doneCalled.current = true;
        onDone();
      }
      return;
    }
    const id = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(id);
  }, [remaining]);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const isDone = remaining <= 0;
  const dashOffset = isDone ? 0 : circumference * (1 - remaining / seconds);

  return (
    <div className="timer">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke="#E8E2D8"
          strokeWidth="6"
        />
        <circle
          cx="60" cy="60" r={radius}
          fill="none"
          stroke={isDone ? '#8BAE9A' : '#5F8B7A'}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 60 60)"
          style={{ transition: 'stroke-dashoffset 0.9s linear' }}
        />
        <text
          x="60" y="60"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={isDone ? '28' : '24'}
          fontWeight="bold"
          fill={isDone ? '#5F8B7A' : '#2D2D2D'}
          fontFamily="'Hiragino Sans', sans-serif"
        >
          {isDone ? '✓' : remaining}
        </text>
      </svg>
    </div>
  );
}
