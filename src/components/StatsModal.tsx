import type { Stats } from '../engine/game';

interface StatsModalProps {
  stats: Stats;
  onClose: () => void;
  shareText?: string;
}

export default function StatsModal({ stats, onClose, shareText }: StatsModalProps) {
  const winRate = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  const maxDist = Math.max(...stats.distribution, 1);

  function handleShare() {
    if (shareText) {
      navigator.clipboard.writeText(shareText).then(() => {
        alert('Copied to clipboard!');
      });
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>Statistics</h2>

        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{stats.played}</span>
            <span className="stat-label">Played</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{winRate}</span>
            <span className="stat-label">Win %</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.currentStreak}</span>
            <span className="stat-label">Streak</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.maxStreak}</span>
            <span className="stat-label">Max</span>
          </div>
        </div>

        <h3>Guess Distribution</h3>
        <div className="distribution">
          {stats.distribution.map((count, i) => (
            <div key={i} className="dist-row">
              <span className="dist-label">{i + 1}</span>
              <div className="dist-bar-bg">
                <div
                  className="dist-bar"
                  style={{ width: `${(count / maxDist) * 100}%` }}
                >
                  {count}
                </div>
              </div>
            </div>
          ))}
        </div>

        {shareText && (
          <button className="share-button" onClick={handleShare}>
            📋 Share Results
          </button>
        )}
      </div>
    </div>
  );
}
