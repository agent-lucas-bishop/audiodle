import { useState, useEffect, useRef, useCallback } from 'react';
import Header from './components/Header';
import Waveform from './components/Waveform';
import PlayButton from './components/PlayButton';
import GuessInput from './components/GuessInput';
import GuessList from './components/GuessList';
import StatsModal from './components/StatsModal';
import HelpModal from './components/HelpModal';
import { synthesizeSound, playBuffer, stopCurrentSound } from './engine/audio';
import {
  getTodayString, getDailySound, getDuration,
  getMaxReplays, getMaxGuesses, checkGuess,
  loadStats, saveStats, loadGameState, saveGameState,
  generateShareText,
} from './engine/game';
import type { GameState, Stats } from './engine/game';
import { CATEGORY_EMOJIS } from './data/sounds';

function App() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = loadGameState();
    if (saved) return saved;
    const date = getTodayString();
    return {
      date,
      sound: getDailySound(date),
      guesses: [],
      status: 'playing',
      replaysLeft: getMaxReplays(),
    };
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [stats, setStats] = useState<Stats>(loadStats);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const bufferRef = useRef<AudioBuffer | null>(null);

  // Save game state whenever it changes
  useEffect(() => {
    saveGameState(gameState);
  }, [gameState]);

  // Pre-synthesize the full sound buffer (8 seconds max)
  useEffect(() => {
    bufferRef.current = synthesizeSound(gameState.sound.oscillator, 8);
  }, [gameState.sound]);

  const currentDuration = getDuration(gameState.guesses.length);

  const handlePlay = useCallback(() => {
    if (isPlaying) return;
    if (gameState.status !== 'playing' && gameState.replaysLeft <= 0) return;

    if (hasPlayedOnce && gameState.status === 'playing') {
      setGameState(prev => ({
        ...prev,
        replaysLeft: Math.max(0, prev.replaysLeft - 1),
      }));
    }

    setIsPlaying(true);
    setHasPlayedOnce(true);

    const duration = gameState.status === 'playing' ? currentDuration : 8;

    if (bufferRef.current) {
      playBuffer(bufferRef.current, duration, () => {
        setIsPlaying(false);
      });
    }
  }, [isPlaying, gameState.status, gameState.replaysLeft, hasPlayedOnce, currentDuration]);

  const handleGuess = useCallback((guessText: string) => {
    if (gameState.status !== 'playing') return;

    stopCurrentSound();
    setIsPlaying(false);

    const guess = checkGuess(guessText, gameState.sound);
    const newGuesses = [...gameState.guesses, guess];
    let newStatus: GameState['status'] = 'playing';

    if (guess.correct) {
      newStatus = 'won';
    } else if (newGuesses.length >= getMaxGuesses()) {
      newStatus = 'lost';
    }

    const newState: GameState = {
      ...gameState,
      guesses: newGuesses,
      status: newStatus,
      replaysLeft: getMaxReplays(), // Reset replays each guess
    };

    setGameState(newState);
    setHasPlayedOnce(false);

    // Update stats if game ended
    if (newStatus !== 'playing') {
      const newStats = { ...stats };
      newStats.played++;
      if (newStatus === 'won') {
        newStats.won++;
        newStats.currentStreak++;
        newStats.maxStreak = Math.max(newStats.maxStreak, newStats.currentStreak);
        newStats.distribution[newGuesses.length - 1]++;
      } else {
        newStats.currentStreak = 0;
      }
      setStats(newStats);
      saveStats(newStats);

      setTimeout(() => setShowStats(true), 1500);
    }
  }, [gameState, stats]);

  const shareText = gameState.status !== 'playing' ? generateShareText(gameState) : undefined;

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="equalizer-bg">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="eq-bar" style={{
            animationDelay: `${i * 0.1}s`,
            height: `${20 + Math.random() * 60}%`,
          }} />
        ))}
      </div>

      <Header onStatsClick={() => setShowStats(true)} onHelpClick={() => setShowHelp(true)} />

      <main className="main">
        <div className="duration-indicator">
          <span className="duration-label">Listening time:</span>
          <span className="duration-value">{currentDuration}s</span>
          <div className="duration-bar">
            {[1, 2, 3, 4, 5, 8].map((_, i) => (
              <div
                key={i}
                className={`duration-segment ${i < gameState.guesses.length + 1 ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

        <Waveform isPlaying={isPlaying} width={320} height={100} />

        <PlayButton
          isPlaying={isPlaying}
          onClick={handlePlay}
          disabled={
            isPlaying ||
            (gameState.status === 'playing' && hasPlayedOnce && gameState.replaysLeft <= 0)
          }
          replaysLeft={gameState.replaysLeft}
        />

        {gameState.status === 'playing' && (
          <GuessInput onGuess={handleGuess} disabled={!hasPlayedOnce} />
        )}

        {gameState.status !== 'playing' && (
          <div className={`result-banner ${gameState.status}`}>
            {gameState.status === 'won' ? (
              <p>🎉 You got it! It was <strong>{gameState.sound.name}</strong>
                {' '}{CATEGORY_EMOJIS[gameState.sound.category]}</p>
            ) : (
              <p>😔 The sound was <strong>{gameState.sound.name}</strong>
                {' '}{CATEGORY_EMOJIS[gameState.sound.category]}</p>
            )}
            <button className="share-button" onClick={() => {
              if (shareText) {
                navigator.clipboard.writeText(shareText);
                alert('Copied to clipboard!');
              }
            }}>
              📋 Share
            </button>
          </div>
        )}

        <GuessList guesses={gameState.guesses} targetCategory={gameState.sound.category} />
      </main>

      {showStats && (
        <StatsModal stats={stats} onClose={() => setShowStats(false)} shareText={shareText} />
      )}
      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
    </div>
  );
}

export default App;
