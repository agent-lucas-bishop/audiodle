import { SOUNDS } from '../data/sounds';
import type { Sound, Category } from '../data/sounds';

const DURATIONS = [1, 2, 3, 4, 5, 8]; // seconds per guess
const MAX_REPLAYS = 3;

export interface GameState {
  date: string;
  sound: Sound;
  guesses: Guess[];
  status: 'playing' | 'won' | 'lost';
  replaysLeft: number;
}

export interface Guess {
  name: string;
  category: Category;
  correct: boolean;
}

export function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function seededRandom(seed: string): number {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const ch = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + ch;
    hash = hash & hash;
  }
  const x = Math.sin(hash) * 10000;
  return x - Math.floor(x);
}

export function getDailySound(date: string): Sound {
  const idx = Math.floor(seededRandom(date + '-audiodle') * SOUNDS.length);
  return SOUNDS[idx];
}

export function getDuration(guessNumber: number): number {
  return DURATIONS[Math.min(guessNumber, DURATIONS.length - 1)];
}

export function getMaxReplays(): number {
  return MAX_REPLAYS;
}

export function getMaxGuesses(): number {
  return DURATIONS.length;
}

export function checkGuess(guess: string, target: Sound): Guess {
  const normalizedGuess = guess.toLowerCase().trim();
  const normalizedName = target.name.toLowerCase();
  const allNames = [normalizedName, ...target.aliases.map(a => a.toLowerCase())];
  const correct = allNames.some(n => n === normalizedGuess);
  
  // Find the category of the guessed sound (if it exists in our list)
  const guessedSound = SOUNDS.find(s => 
    s.name.toLowerCase() === normalizedGuess || 
    s.aliases.some(a => a.toLowerCase() === normalizedGuess)
  );
  
  return {
    name: guess,
    category: guessedSound?.category || target.category,
    correct,
  };
}

// Stats
export interface Stats {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  distribution: number[];
}

const STATS_KEY = 'audiodle-stats';
const STATE_KEY = 'audiodle-state';

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { played: 0, won: 0, currentStreak: 0, maxStreak: 0, distribution: [0, 0, 0, 0, 0, 0] };
}

export function saveStats(stats: Stats): void {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function loadGameState(): GameState | null {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const state = JSON.parse(raw);
      if (state.date === getTodayString()) return state;
    }
  } catch {}
  return null;
}

export function saveGameState(state: GameState): void {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

export function generateShareText(state: GameState): string {
  const guessCount = state.status === 'won' ? state.guesses.length : 'X';
  const maxGuesses = getMaxGuesses();
  
  const grid = state.guesses.map(g => {
    if (g.correct) return '🟩';
    return '🟥';
  }).join('');
  
  const remaining = state.status === 'won' 
    ? '' 
    : '⬛'.repeat(maxGuesses - state.guesses.length);
  
  return `🔊 Audiodle ${state.date}\n${guessCount}/${maxGuesses}\n\n${grid}${remaining}\n\nhttps://audiodle.vercel.app`;
}
