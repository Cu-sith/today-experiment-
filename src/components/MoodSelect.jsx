import { moodExperiments, allExperiments } from '../data/experiments';

const moods = [
  { key: 'nothing',    label: '何もしたくない',       emoji: '😵' },
  { key: 'busy',       label: '頭が忙しい',           emoji: '🌪' },
  { key: 'alone',      label: '一人だと進まない',     emoji: '👥' },
  { key: 'distracted', label: '気が散る',             emoji: '🎯' },
  { key: 'why',        label: 'なぜやらなきゃならない？', emoji: '🤔' },
  { key: 'random',     label: 'おまかせ',             emoji: '🎲' },
];

export default function MoodSelect({ onSelect }) {
  const handleSelect = (key) => {
    if (key === 'random') {
      const shuffled = [...allExperiments].sort(() => Math.random() - 0.5);
      onSelect(null, shuffled.slice(0, 3));
    } else {
      onSelect(key, moodExperiments[key].experiments);
    }
  };

  return (
    <div className="screen mood-select">
      <div className="cushie-bubble">
        <span className="cushie-name">🐕 クーシー</span>
        <p className="cushie-text">
          さてさて。<br />今どんな感じ？
        </p>
        <p className="cushie-sub">なんとなくでいい。</p>
      </div>
      <div className="mood-grid">
        {moods.map((mood) => (
          <button
            key={mood.key}
            className="mood-btn"
            onClick={() => handleSelect(mood.key)}
          >
            <span className="mood-emoji">{mood.emoji}</span>
            <span className="mood-label">{mood.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
