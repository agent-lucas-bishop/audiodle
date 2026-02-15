interface HelpModalProps {
  onClose: () => void;
}

export default function HelpModal({ onClose }: HelpModalProps) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>How to Play</h2>
        <div className="help-content">
          <p>Identify the mystery sound effect in <strong>6 guesses</strong>.</p>
          <ul>
            <li>🔊 Press <strong>play</strong> to hear the sound</li>
            <li>⏱️ You start with <strong>1 second</strong> of audio</li>
            <li>❌ Each wrong guess reveals <strong>more</strong> of the clip</li>
            <li>🔄 You get <strong>3 replays</strong> per guess</li>
            <li>💡 Category feedback helps narrow it down</li>
          </ul>
          <h3>Categories</h3>
          <ul className="category-list">
            <li>🐾 Animal — pets, wildlife, insects</li>
            <li>🌿 Nature — weather, water, earth</li>
            <li>⚙️ Machine — vehicles, tools, electronics</li>
            <li>🧑 Human — body sounds, voices</li>
            <li>🎵 Music — instruments, musical sounds</li>
            <li>🏠 Household — home, everyday objects</li>
          </ul>
          <p className="help-note">A new sound every day at midnight!</p>
        </div>
      </div>
    </div>
  );
}
