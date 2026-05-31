export default function TitleScreen({ onStart }) {
  return (
    <div className="screen title-screen">
      <div className="title-top">
        <span className="title-cushie-label">🐕 クーシー</span>
      </div>
      <div className="title-main">
        <h1 className="title-heading">今日の実験</h1>
        <p className="title-text">
          やる気が出ない？<br />
          ちょっと息抜きしたい？<br />
          さてさて。
        </p>
      </div>
      <button className="start-btn" onClick={onStart}>
        はじめる
      </button>
    </div>
  );
}
