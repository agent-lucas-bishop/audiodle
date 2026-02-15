import { getMaxGuesses } from '../engine/game';
import type { Guess } from '../engine/game';
import { CATEGORY_EMOJIS } from '../data/sounds';
import type { Category } from '../data/sounds';

interface GuessListProps {
  guesses: Guess[];
  targetCategory: Category;
}

export default function GuessList({ guesses, targetCategory }: GuessListProps) {
  const maxGuesses = getMaxGuesses();
  const slots = Array.from({ length: maxGuesses }, (_, i) => guesses[i] || null);

  return (
    <div className="guess-list">
      {slots.map((guess, i) => (
        <div
          key={i}
          className={`guess-row ${
            guess ? (guess.correct ? 'correct' : 'wrong') : 'empty'
          }`}
        >
          <span className="guess-number">{i + 1}</span>
          {guess ? (
            <>
              <span className="guess-name">{guess.name}</span>
              <span className="guess-category" title={guess.category}>
                {CATEGORY_EMOJIS[guess.category]}
                {guess.category === targetCategory && !guess.correct && (
                  <span className="category-match">✓</span>
                )}
              </span>
            </>
          ) : (
            <span className="guess-placeholder">—</span>
          )}
        </div>
      ))}
    </div>
  );
}
