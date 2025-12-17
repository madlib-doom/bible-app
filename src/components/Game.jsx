import { useState } from 'react';
import { bibleWords } from '../data/bibleWords.js';
import { shuffleLetters } from '../utils/shuffleLetters.js';
import HexLetter from './HexLetter.jsx';
import './Game.css';

function Game() {
  const initializeGame = () => {
    const word = bibleWords[Math.floor(Math.random() * bibleWords.length)];
    return {
      targetWord: word,
      shuffledLetters: shuffleLetters(word)
    };
  };

  const [gameState, setGameState] = useState(initializeGame);
  const [currentGuess, setCurrentGuess] = useState([]);

  const [usedIndices, setUsedIndices] = useState(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [isIncorrect, setIsIncorrect] = useState(false);

  const handleLetterClick = (letter, index) => {
    if (usedIndices.has(index) || isComplete || isIncorrect) return;
  
    setCurrentGuess(prev => [...prev, letter]);
    setUsedIndices(prev => new Set([...prev, index]));
  };
  

  const handleClear = () => {
    setCurrentGuess([]);
    setUsedIndices(new Set());
    setIsIncorrect(false);
  };
  

  const handleSubmit = () => {
    if (currentGuess.join('') === gameState.targetWord) {
      setIsComplete(true);
    } else {
      setIsIncorrect(true);
    }
  };
  

  const handleReset = () => {
    setGameState(initializeGame());
    setCurrentGuess([]);
    setUsedIndices(new Set());
    setIsComplete(false);
    setIsIncorrect(false);
  };

  if (isComplete) {
    return (
      <div className="game-container">
        <div className="success-message">
          <h2>Correct! The word was "{gameState.targetWord}"</h2>
          <button onClick={handleReset} className="reset-button">
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <h2>Form the Bible word!</h2>
      
      <div className="hex-grid">
        {gameState.shuffledLetters.map((letter, index) => (
          <HexLetter
            key={index}
            letter={letter}
            isUsed={usedIndices.has(index)}
            onClick={() => handleLetterClick(letter, index)}
          />
        ))}
      </div>

      <div className={`word-formation ${isIncorrect ? 'incorrect' : ''}`}>
  <div className="word-label">Current Guess</div>

  <div className="joined-word">
    {currentGuess.length === 0 && (
      <span className="empty-hint">
        Click letters above to join them
      </span>
    )}

    {currentGuess.map((letter, index) => (
      <span key={index} className="joined-letter">
        {letter}
        {index < currentGuess.length - 1 && (
          <span className="joiner">—</span>
        )}
      </span>
    ))}
  </div>

  {isIncorrect && (
    <div className="error-message">
      Incorrect! Clear and try again.
    </div>
  )}
</div>


      <div className="guess-section">
        <div className="button-group">
          <button onClick={handleSubmit} className="btn btn-submit" disabled={currentGuess.length === 0}>
            Submit
          </button>
          <button onClick={handleClear} className="btn btn-clear">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default Game;

