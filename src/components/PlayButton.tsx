interface PlayButtonProps {
  isPlaying: boolean;
  onClick: () => void;
  disabled: boolean;
  replaysLeft: number;
}

export default function PlayButton({ isPlaying, onClick, disabled, replaysLeft }: PlayButtonProps) {
  return (
    <div className="play-button-container">
      <button
        className={`play-button ${isPlaying ? 'playing' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={onClick}
        disabled={disabled}
        aria-label={isPlaying ? 'Playing...' : 'Play sound'}
      >
        {isPlaying ? (
          <div className="equalizer-icon">
            <span /><span /><span /><span />
          </div>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <div className="replays-indicator">
        {replaysLeft > 0 ? `${replaysLeft} replay${replaysLeft !== 1 ? 's' : ''} left` : 'No replays left'}
      </div>
    </div>
  );
}
