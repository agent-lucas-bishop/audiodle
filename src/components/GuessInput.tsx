import { useState, useRef, useEffect } from 'react';
import { SOUNDS } from '../data/sounds';

interface GuessInputProps {
  onGuess: (guess: string) => void;
  disabled: boolean;
}

export default function GuessInput({ onGuess, disabled }: GuessInputProps) {
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  const allNames = SOUNDS.map(s => s.name);

  useEffect(() => {
    if (value.length >= 1) {
      const filtered = allNames.filter(n =>
        n.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 8);
      setSuggestions(filtered);
      setSelectedIdx(-1);
    } else {
      setSuggestions([]);
    }
  }, [value]);

  function submit(name?: string) {
    const guess = name || value;
    if (!guess.trim()) return;
    onGuess(guess.trim());
    setValue('');
    setSuggestions([]);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx(i => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx(i => Math.max(i - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIdx >= 0 && suggestions[selectedIdx]) {
        submit(suggestions[selectedIdx]);
      } else {
        submit();
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
    }
  }

  return (
    <div className="guess-input-container">
      <div className="guess-input-wrapper">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Guess the sound..."
          disabled={disabled}
          autoComplete="off"
          className="guess-input"
        />
        <button
          className="guess-submit"
          onClick={() => submit()}
          disabled={disabled || !value.trim()}
        >
          GUESS
        </button>
      </div>
      {suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((s, i) => (
            <li
              key={s}
              className={`suggestion-item ${i === selectedIdx ? 'selected' : ''}`}
              onClick={() => submit(s)}
              onMouseEnter={() => setSelectedIdx(i)}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
