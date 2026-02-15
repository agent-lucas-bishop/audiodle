interface HeaderProps {
  onStatsClick: () => void;
  onHelpClick: () => void;
}

export default function Header({ onStatsClick, onHelpClick }: HeaderProps) {
  return (
    <header className="header">
      <button className="header-btn" onClick={onHelpClick} aria-label="Help">?</button>
      <h1 className="title">
        <span className="title-icon">🔊</span>
        AUDIODLE
      </h1>
      <button className="header-btn" onClick={onStatsClick} aria-label="Stats">📊</button>
    </header>
  );
}
